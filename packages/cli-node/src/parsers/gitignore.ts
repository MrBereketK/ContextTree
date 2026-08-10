import * as fs from "fs";
import * as path from "path";
import ignore, { Ignore } from "ignore";

export function getGitIgnore(dir: string): Ignore {
  const ig = ignore();
  const gitignorePath = path.join(dir, ".gitignore");

  // If the .gitignore file exists, read its contents
  if (fs.existsSync(gitignorePath)) {
    const fileContents = fs.readFileSync(gitignorePath, "utf-8");
    ig.add(fileContents);
  }

  // We ALWAYS want to ignore the hidden .git folder itself
  ig.add(".git");

  return ig;
}
