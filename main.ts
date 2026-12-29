// Reverse the lines of a text file, byte for byte.
//
// Only the byte 0x0A (LF) ends a line. Every other byte of a line is kept
// exactly as it was: carriage returns, a byte-order mark, NUL bytes, blanks
// at either end, and multi-byte UTF-8 characters all stay in their line.
// Working on the raw bytes (never decoding the text) is what makes that
// exact, and it also makes the program fast on the largest files.
//
// A newline at the end of the file ends its last line; no empty line follows
// it. A last line without a newline is still a line, and gains one in the
// answer. An empty file gives an empty answer.
//
// Run modes:
//   node main.ts <path>   read that file, write the answer to standard output
//   node main.ts          read the one .in file in $MAKEFUN_INPUT_DIR
//                         (default /input) and write <id>.out into
//                         $MAKEFUN_OUTPUT_DIR (default /output)

import { mkdirSync, readdirSync, readFileSync, writeFileSync, writeSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function reverseLines(data: Buffer): Buffer {
  if (data.length === 0) {
    return data;
  }

  // The start offset of every line. A line starts just after each LF,
  // unless that LF is the file's last byte: then it merely ends the
  // final line and no further line begins.
  const starts: number[] = [0];
  let searchFrom = 0;
  for (;;) {
    const newlineAt = data.indexOf(LF, searchFrom);
    if (newlineAt === -1) {
      break;
    }
    if (newlineAt + 1 < data.length) {
      starts.push(newlineAt + 1);
    }
    searchFrom = newlineAt + 1;
  }

  const endsWithNewline = data[data.length - 1] === LF;
  // The answer holds the same bytes as the input, plus one LF when the
  // input's last line had no newline of its own.
  const answer = Buffer.alloc(data.length + (endsWithNewline ? 0 : 1));

  let written = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    // This line runs up to (not including) the LF that ends it: the byte
    // just before the next line's start, or the end of the file.
    let end: number;
    if (i + 1 < starts.length) {
      end = starts[i + 1] - 1;
    } else {
      end = endsWithNewline ? data.length - 1 : data.length;
    }
    data.copy(answer, written, start, end);
    written += end - start;
    answer[written] = LF;
    written += 1;
  }
  return answer;
}

// Two run modes share reverseLines above: argument mode writes the answer
// to stdout for the named file, while grader mode (no argument) reads the
// single .in file and writes the matching .out file, as described at the top.
const argumentPath = process.argv[2];
if (argumentPath !== undefined) {
  const answer = reverseLines(readFileSync(argumentPath));
  if (answer.length > 0) {
    writeSync(1, answer);
  }
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
  if (inputName === undefined) {
    throw new Error(`no .in file in ${inputDir}`);
  }
  const id = inputName.slice(0, -".in".length);
  const answer = reverseLines(readFileSync(join(inputDir, inputName)));
  mkdirSync(outputDir, { recursive: true });
  // Written synchronously, so the answer is complete before the program
  // ends, including the empty answer for an empty input file.
  writeFileSync(join(outputDir, `${id}.out`), answer);
}
