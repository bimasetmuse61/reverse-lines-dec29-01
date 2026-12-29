[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/bimasetmuse61/reverse-lines-dec29-01/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/bimasetmuse61/reverse-lines-dec29-01/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# reverse-lines-dec29-01

Reverses the lines of a text file byte for byte: only LF (0x0A) ends a line,
and every other byte of each line is preserved exactly, including carriage
returns, a byte-order mark, and blanks at either end. An empty input gives an
empty output, and a final line without a newline gains one.

Run it with Node.js 22:

```sh
node main.ts <input-file>
```

The answer is written to standard output. With no argument, the program reads
the single `.in` file in `$MAKEFUN_INPUT_DIR` (default `/input`) and writes
the matching `.out` file into `$MAKEFUN_OUTPUT_DIR` (default `/output`).
