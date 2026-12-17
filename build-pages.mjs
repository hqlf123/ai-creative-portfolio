import { cpSync, existsSync, readdirSync } from "node:fs";
if (existsSync("docs") && readdirSync("docs",{ recursive: true }).some(f => !existsSync("portfolio/" + f))) {
  throw new Error("Unexpected files in docs. Use a clean build directory.");
}
cpSync("portfolio", "docs", { recursive: true });
