import fs from "fs";
import path from "path";

export function readTestData(fileName) {
  const filePath = path.join(
    process.cwd(),
    "testData",
    fileName
  );

  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}