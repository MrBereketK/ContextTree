import * as fs from "node:fs";
import * as path from "node:path";
import { getGitIgnore } from "./parsers/gitignore";
import { Ignore } from "ignore";

export function scanDirectory(
  baseDir: string,
  currentDir: string = baseDir,
  depth: number = 0,
  ig?: Ignore,
): string {
  if (!ig) {
    ig = getGitIgnore(baseDir);
  }

  let treeOutput = ""; // Store the output here instead of logging it
  const items = fs.readdirSync(currentDir);

  for (const item of items) {
    const fullPath = path.join(currentDir, item);
    let relativePath = path
      .relative(baseDir, fullPath)
      .split(path.sep)
      .join("/");

    if (ig.ignores(relativePath)) continue;

    const stat = fs.statSync(fullPath);
    const indent = "  ".repeat(depth);

    if (stat.isDirectory()) {
      treeOutput += `${indent}📁 ${item}/\n`;
      // Add the sub-directory output to our current output
      treeOutput += scanDirectory(baseDir, fullPath, depth + 1, ig);
    } else {
      treeOutput += `${indent}📄 ${item}\n`;
    }
  }

  return treeOutput;
}
