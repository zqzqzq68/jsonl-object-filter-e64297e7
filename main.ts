// JSONL object filter for Node 22.
//
// The grader starts this program with no argument. The single input
// file sits in /input as <id>.in and the answer belongs in
// /output/<id>.out. A line ends only at a line feed byte; every
// other byte, carriage returns included, belongs to the line.
// A line passes when the whole line is one JSON value and that
// value is an object. Passing lines are copied byte for byte and
// each is followed by one line feed. The answer file is written
// even when nothing passes, so an empty input yields an empty
// answer rather than a missing file.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = "/input";
const outputDir = "/output";
const lineFeed = 0x0a;
const carriageReturn = 0x0d;
const space = 0x20;
const tab = 0x09;
const openBrace = 0x7b;

// JSON white space inside one line can only be space, tab or CR,
// because an LF would have ended the line before this point.
function firstMeaningfulByte(line: Buffer): number {
  for (let index = 0; index < line.length; index += 1) {
    const byte = line[index];
    if (byte !== space && byte !== tab && byte !== carriageReturn) {
      return byte;
    }
  }
  return -1;
}

// Only a line whose first meaningful byte opens an object can hold
// a top level object, so other lines never reach the parser. For
// candidate lines JSON.parse applies the RFC 8259 grammar exactly:
// malformed numbers, bad escapes, raw control characters in
// strings, trailing commas and second values all throw, while
// duplicate keys, empty keys and lone surrogate escapes pass.
function lineIsJsonObject(line: Buffer): boolean {
  if (firstMeaningfulByte(line) !== openBrace) {
    return false;
  }
  let value: unknown;
  try {
    value = JSON.parse(line.toString("utf8"));
  } catch {
    return false;
  }
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const lineFeedBuffer = Buffer.from([lineFeed]);

function filterLines(data: Buffer): Buffer {
  const kept: Buffer[] = [];
  let keptBytes = 0;
  let start = 0;
  while (start < data.length) {
    const end = data.indexOf(lineFeed, start);
    const lineEnd = end === -1 ? data.length : end;
    const line = data.subarray(start, lineEnd);
    if (lineIsJsonObject(line)) {
      kept.push(line);
      kept.push(lineFeedBuffer);
      keptBytes += line.length + 1;
    }
    if (end === -1) {
      break;
    }
    start = end + 1;
  }
  // Passing the exact total lets concat allocate the answer once,
  // which matters on the multi-megabyte practice input.
  return Buffer.concat(kept, keptBytes);
}

function main(): void {
  const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  names.sort();
  const inputName = names[0];
  const caseId = inputName.slice(0, -".in".length);
  const data = readFileSync(join(inputDir, inputName));
  const answer = filterLines(data);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, caseId + ".out"), answer);
}

main();
