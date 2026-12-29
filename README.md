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
