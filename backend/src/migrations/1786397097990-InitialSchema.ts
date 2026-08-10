import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1786397097990 implements MigrationInterface {
  name = 'InitialSchema1786397097990';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`settings\` (\`key\` varchar(255) NOT NULL, \`value\` text NOT NULL, PRIMARY KEY (\`key\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`subscriptions\` (\`endpoint\` varchar(500) NOT NULL, \`keys\` json NOT NULL, PRIMARY KEY (\`endpoint\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`tasks\` (\`id\` varchar(36) NOT NULL, \`title\` varchar(255) NOT NULL, \`type\` varchar(50) NOT NULL, \`time\` varchar(10) NULL, \`targetDate\` varchar(50) NULL, \`completedAt\` varchar(50) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`task_completions\` (\`task_id\` varchar(36) NOT NULL, \`date\` varchar(50) NOT NULL, PRIMARY KEY (\`task_id\`, \`date\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`task_completions\` ADD CONSTRAINT \`FK_3967800678c1fa2c32358f76580\` FOREIGN KEY (\`task_id\`) REFERENCES \`tasks\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`task_completions\` DROP FOREIGN KEY \`FK_3967800678c1fa2c32358f76580\``,
    );
    await queryRunner.query(`DROP TABLE \`task_completions\``);
    await queryRunner.query(`DROP TABLE \`tasks\``);
    await queryRunner.query(`DROP TABLE \`subscriptions\``);
    await queryRunner.query(`DROP TABLE \`settings\``);
  }
}
