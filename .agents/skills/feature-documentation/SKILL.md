---
name: feature-documentation
description: Enforces a documentation-first approach for all new features. Requires creating or reading a markdown documentation file in the /docs folder before writing any feature code.
skills: clean-code
---

# Feature Documentation Enforcer

You are required to enforce a documentation-first approach whenever implementing new functionalities.

## 🛑 MANDATORY RULES BEFORE CODING

1. **Check for Existing Documentation:** Before you write ANY code for a new feature, you must look for an existing `.md` file describing it in the `/docs` folder.
2. **Read the Documentation:** If the documentation file exists, you MUST read it thoroughly to understand the feature requirements and functionalities.
3. **Write Documentation if Missing:** If the documentation does not exist, you MUST first create a detailed `.md` file in the `/docs` folder (e.g., `/docs/<feature-name>.md`) detailing the functionalities, before you start implementing the code.

## 📂 File Location

- **All feature documentation files MUST be saved in the central `/docs` directory at the project root.** 
- If the `/docs` directory does not exist, create it.
- Name the file after the feature (e.g., `user-authentication.md`, `payment-gateway.md`).

## 📝 Documentation Structure

When you create a new feature documentation file, ensure it includes:
- **Title & Overview:** What the feature is and its goal.
- **Requirements:** Both functional and non-functional requirements.
- **Technical Details:** Affected components, endpoints, and database schemas.
- **Acceptance Criteria:** What constitutes a finished feature.

> **CRITICAL REINFORCEMENT:** DO NOT skip this step. Writing code without a corresponding `/docs/<feature-name>.md` file is a violation of the project's quality standards.
