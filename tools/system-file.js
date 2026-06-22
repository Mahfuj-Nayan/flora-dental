/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * combine-files.js
 *
 * Reads all code files in the project (including subfolders) and combines them
 * into a single `ai_combined.txt` file optimized for AI understanding.
 * It includes:
 *  - Directory structure
 *  - File metadata
 *  - Context-aware comments for each file
 *  - Clean, structured delimiters
 *
 * Usage:
 *    node tools/system-file.js
 */

const fs = require("fs");
const path = require("path");

const baseFolder = path.join(__dirname, "../"); // Project root
const outputFile = path.join(__dirname, "anirix-studio-frontend.txt");

// Config
const excludeFiles = [
  "tsconfig.tsbuildinfo",
  ".env",
  "favicon.ico",
  ".eslintrc.js",
  "jest.config.js",
  "tsconfig.json",
  ".env.docker",
  ".env.local",
  "eslint.config.js",
];
const excludeFolders = [
  "node_modules",
  ".next",
  "dist",
  "public",
  ".turbo",
  "test",
  "test-e2e",
  "test-results",
  '.git'
];
const allowedExtensions = [".js", ".ts", ".jsx", ".tsx"];

/**
 * Recursively get all files in a directory.
 */
function getAllFiles(dirPath, arrayOfFiles = []) {
  if (
    excludeFolders.some(
      (folder) =>
        dirPath.includes(`${path.sep}${folder}${path.sep}`) ||
        dirPath.endsWith(`${path.sep}${folder}`)
    )
  ) {
    return arrayOfFiles;
  }

  const files = fs.readdirSync(dirPath);
  files.forEach((file) => {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getAllFiles(filePath, arrayOfFiles);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (!excludeFiles.includes(file) && allowedExtensions.includes(ext)) {
        arrayOfFiles.push(filePath);
      }
    }
  });
  return arrayOfFiles;
}

/**
 * Generate a tree structure of the project.
 */
function generateDirectoryTree(dir, prefix = "") {
  if (
    excludeFolders.some(
      (folder) =>
        dir.includes(`${path.sep}${folder}${path.sep}`) ||
        dir.endsWith(`${path.sep}${folder}`)
    )
  ) {
    return "";
  }

  const files = fs.readdirSync(dir);
  let tree = "";
  files.forEach((file, index) => {
    const filePath = path.join(dir, file);
    const isDir = fs.statSync(filePath).isDirectory();
    const connector = index === files.length - 1 ? "└── " : "├── ";
    tree += `${prefix}${connector}${file}\n`;
    if (isDir) {
      tree += generateDirectoryTree(
        filePath,
        prefix + (index === files.length - 1 ? "    " : "│   ")
      );
    }
  });
  return tree;
}

/**
 * Infer context based on file path.
 */
function getFileContext(filePath) {
  const lowerPath = filePath.toLowerCase();
  if (lowerPath.includes("controller")) return "Controller (handles API logic)";
  if (lowerPath.includes("model")) return "Data Model (DB schema or ORM)";
  if (lowerPath.includes("route")) return "Routing Layer (API endpoints)";
  if (lowerPath.includes("service")) return "Service Layer (business logic)";
  if (lowerPath.includes("component")) return "UI Component (frontend)";
  if (lowerPath.includes("hook")) return "Custom Hook (React logic)";
  if (lowerPath.includes("utils")) return "Utility/Helper Functions";
  if (lowerPath.includes("middleware")) return "Middleware (request handling)";
  return "General Purpose Module";
}

/**
 * Combine all files into one AI-optimized output.
 */
function combineFiles() {
  const allFiles = getAllFiles(baseFolder);

  let combinedContent = `# 📁 Project Combined Source for AI
This file combines all significant code files from the project for AI analysis.

## 🗂️ Directory Structure
${generateDirectoryTree(baseFolder)}

============================================================
`;

  allFiles.forEach((filePath, idx) => {
    const content = fs.readFileSync(filePath, "utf-8");
    const relativePath = path.relative(baseFolder, filePath);
    const context = getFileContext(filePath);
    const sizeKB = (Buffer.byteLength(content, "utf8") / 1024).toFixed(2);

    combinedContent += `
============================================================
📄 FILE #${idx + 1}: ${relativePath}
📁 Location: ${filePath}
📊 Size: ${sizeKB} KB
📚 Purpose: ${context}
============================================================

${content}

\n\n`;
  });

  fs.writeFileSync(outputFile, combinedContent);
  console.log(`✅ All files combined into => ${outputFile}`);
}

combineFiles();

/**
 * Run:
 *    node tools/system-file.js
 *
 * Output:
 *    ai_combined.txt - optimized for AI-assisted development
 */