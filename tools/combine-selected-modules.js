/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * combine-selected-modules.js
 *
 * Combines selected folders/files and outputs them into one file.
 * Now supports simple wildcards (e.g., "src/features/*
 */

const fs = require("fs");
const path = require("path");

// Project root: tools/ → root
const ROOT_DIR = path.resolve(__dirname, "..");

// Allowed extensions
const INCLUDE_EXTENSIONS = [".tsx", ".ts"];

// ---------------------------
// Correct Selected Modules
// ---------------------------
const selectedModules = [
  // "src/features/*/api",
  // "src/features/settings",
  // "src/components/admin/settings",
  // "src/app/[locale]/dashboard/staff",
  // "src/components/admin/staff",
  // "src/features/staff",
  // "src/components/admin/products",
  // "src/features/product",
  // "src/app/[locale]/dashboard/products",
  // "src/features/coupon",
  // "src/app/[locale]/dashboard/coupon",
  // "src/components/admin/coupon",

  // "src/features/banner",
  // "src/components/admin/banner",

  // "src/features/notification",
  // "src/components/admin/notification",

  // "src/features/users",
  // "src/components/admin/sellers",
  // "src/features/staff",
  // "src/components/admin/staff",

  // "src/features/orders",
  // "src/features/analytics",
  // "app",
  "components",
  "lib",
];

/**
 * Expands paths containing a single '*' wildcard into an array of actual existing paths.
 * Example: "src/features/*/
function expandWildcardPaths(relPath) {
  if (!relPath.includes("*")) {
    return [relPath];
  }

  // Split by the directory separator
  const parts = relPath.split("/");
  const wildcardIndex = parts.indexOf("*");

  // If the wildcard is embedded differently, fallback to literal
  if (wildcardIndex === -1) return [relPath];

  // Separate the path before and after the wildcard
  const basePath = parts.slice(0, wildcardIndex).join("/");
  const suffixPath = parts.slice(wildcardIndex + 1).join("/");

  const fullBasePath = path.join(ROOT_DIR, basePath);

  if (!fs.existsSync(fullBasePath)) {
    return [];
  }

  const matchedPaths = [];
  const dirs = fs.readdirSync(fullBasePath);

  for (const dir of dirs) {
    const fullDirPath = path.join(fullBasePath, dir);

    // Check if it's a directory
    if (fs.statSync(fullDirPath).isDirectory()) {
      const prospectivePath = path.join(fullDirPath, suffixPath);

      // If the suffix path exists inside this directory, we have a match
      if (fs.existsSync(prospectivePath)) {
        // Return it relative to ROOT_DIR so it matches the rest of the script's flow
        matchedPaths.push(path.join(basePath, dir, suffixPath));
      }
    }
  }

  return matchedPaths;
}

/**
 * Recursively fetch files
 */
function getFilesRecursively(dir) {
  let results = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      results = results.concat(getFilesRecursively(fullPath));
    } else if (stat.isFile()) {
      const ext = path.extname(item);
      if (INCLUDE_EXTENSIONS.includes(ext)) {
        results.push(fullPath);
      }
    }
  }

  return results;
}

/**
 * Collect files from provided directories / files
 */
function collectFiles(paths) {
  let files = [];

  for (const rawPath of paths) {
    // Expand any wildcards before processing
    const expandedPaths = expandWildcardPaths(rawPath);

    if (expandedPaths.length === 0) {
      console.warn(`⚠ Path or wildcard match does not exist: ${rawPath}`);
      continue;
    }

    for (const relPath of expandedPaths) {
      const fullPath = path.join(ROOT_DIR, relPath);

      if (!fs.existsSync(fullPath)) {
        console.warn(`⚠ Path does not exist: ${relPath}`);
        continue;
      }

      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        files = files.concat(getFilesRecursively(fullPath));
      } else if (stat.isFile()) {
        const ext = path.extname(fullPath);
        if (INCLUDE_EXTENSIONS.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  }

  return files;
}

/**
 * Combine
 */
function combineSelectedModules() {
  console.log("🔎 Combining modules...");

  const files = collectFiles(selectedModules);

  if (files.length === 0) {
    console.log("❌ No matching files found.");
    return;
  }

  let output = "";

  for (const file of files) {
    const relative = path.relative(ROOT_DIR, file);
    console.log("→ " + relative);

    const content = fs.readFileSync(file, "utf-8");

    output += `\n\n/* ===== ${relative} ===== */\n\n`;
    output += content;
  }

  // Extract a safe name for the output file (replace '*' with 'all' to prevent OS filename errors)
  const firstModuleSlices = selectedModules[0].split("/");
  const rawSuffix = firstModuleSlices[firstModuleSlices.length - 1];
  const safeSuffix =
    rawSuffix === "*" ? "all" : rawSuffix.replace(/\*/g, "all");

  const outputFile = path.join(
    __dirname,
    `output-combine-${safeSuffix}-module.txt`,
  );

  fs.writeFileSync(outputFile, output.trim(), "utf-8");

  console.log(`\n✅ Combined ${files.length} files → ${outputFile}`);
}

combineSelectedModules();

// * Run:
//  *    node tools/combine-selected-modules.js
