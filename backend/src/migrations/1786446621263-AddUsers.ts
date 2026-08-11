import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUsers1786446621263 implements MigrationInterface {
  name = 'AddUsers1786446621263';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM \`task_completions\``);
    await queryRunner.query(`DELETE FROM \`tasks\``);
    await queryRunner.query(`DELETE FROM \`settings\``);
    await queryRunner.query(
      `CREATE TABLE \`users\` (\`id\` varchar(36) NOT NULL, \`email\` varchar(255) NOT NULL, \`passwordHash\` varchar(255) NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_97672ac88f789774dd47f7c8be\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`tasks\` ADD \`userId\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`settings\` ADD \`userId\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`settings\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`settings\` ADD PRIMARY KEY (\`key\`, \`userId\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`tasks\` ADD CONSTRAINT \`FK_166bd96559cb38595d392f75a35\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`settings\` ADD CONSTRAINT \`FK_9175e059b0a720536f7726a88c7\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`settings\` DROP FOREIGN KEY \`FK_9175e059b0a720536f7726a88c7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`tasks\` DROP FOREIGN KEY \`FK_166bd96559cb38595d392f75a35\``,
    );
    await queryRunner.query(`ALTER TABLE \`settings\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`settings\` ADD PRIMARY KEY (\`key\`)`,
    );
    await queryRunner.query(`ALTER TABLE \`settings\` DROP COLUMN \`userId\``);
    await queryRunner.query(`ALTER TABLE \`tasks\` DROP COLUMN \`userId\``);
    await queryRunner.query(
      `DROP INDEX \`IDX_97672ac88f789774dd47f7c8be\` ON \`users\``,
    );
    await queryRunner.query(`DROP TABLE \`users\``);
  }
}
