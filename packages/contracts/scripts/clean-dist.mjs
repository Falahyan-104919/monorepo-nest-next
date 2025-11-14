#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, "..");
const distDir = path.resolve(packageRoot, "dist");
const buildInfoFile = path.resolve(packageRoot, "tsconfig.tsbuildinfo");

fs.rmSync(distDir, { recursive: true, force: true });
fs.rmSync(buildInfoFile, { force: true });
