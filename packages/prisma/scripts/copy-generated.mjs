#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, "..");
const sourceDir = path.resolve(packageRoot, "src/generated");
const targetDir = path.resolve(packageRoot, "dist/generated");

if (!fs.existsSync(sourceDir)) {
  console.warn(`[copy-generated] Source directory not found: ${sourceDir}`);
  process.exit(0);
}

fs.rmSync(targetDir, { recursive: true, force: true });
fs.mkdirSync(path.dirname(targetDir), { recursive: true });
fs.cpSync(sourceDir, targetDir, { recursive: true });

console.log(`[copy-generated] Copied ${sourceDir} -> ${targetDir}`);
