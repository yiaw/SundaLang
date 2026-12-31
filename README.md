<p align="center"><img src="assets/logo.svg" width="96" alt="SundaLang logo"></p>

# SundaLang

A small programming language written in Sundanese, with its own lexer, parser, and interpreter in Node.js.

[![Language: Sundanese (loma, Sukabumi)](https://img.shields.io/badge/language-Sundanese%20loma%20Sukabumi-green)](https://github.com/yiaw/SundaLang)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

> Indonesian context: SundaLang uses *basa loma*, the everyday, familiar register of Sundanese as spoken in Sukabumi, West Java. Keywords are everyday words, not the formal *lemes* register. Older formal keywords still work as aliases.

## Features

- A real interpreter, not a transpiler: source code goes through a lexer, a parser that builds an AST, and a tree-walking interpreter.
- Variables with `aya`, printing with `tempo`, input with `nanya`.
- Conditionals with `mun` / `lain mun` / `lain`, loops with `salila` and `keur ... dina`, functions with `jieun` and `balik`.
- Lists with indexing, and built-in functions: `nanya`, `panjang` (length), `tulisan` (to string), `wilangan` (to integer), `desimal` (to decimal), `daptar` (list), and `acak` (random).
- Interactive REPL with the prompt `euy> `.
- Eight runnable examples in `contoh/`, plus an automated test suite in `tes/`.

## Installation

Requires Node.js.

```bash
git clone https://github.com/yiaw/SundaLang.git
cd SundaLang
./install.sh
```

`install.sh` symlinks the `sunda` command into `/usr/local/bin`, so `sunda` works from any folder. The `sunda` file itself is a small bash wrapper around `node sunda.js "$@"`. If you prefer not to install, run `node sunda.js <file>` directly.

## Usage

```bash
sunda bahasa.snd               # run the main example
sunda contoh/01-wilujeng.snd   # run one of the examples
sunda                          # start the REPL, type 'beres' to exit
sunda --help
```

Source files use the `.snd` extension (`.sunda` also works).

```sunda
aya cireng = 2
aya baso = 3
tempo cireng + baso
```

Output: `5`

Blocks use `mimiti` ... `beres`:

```sunda
aya nilai = 85

mun nilai >= 90 mimiti
  tempo "Alus pisan, euy! A"
lain mun nilai >= 75 mimiti
  tempo "Alus, euy! B"
lain mimiti
  tempo "Kudu diajar deui, atuh"
beres

jieun tambah(a, b) mimiti
  balik a + b
beres
```

## How it works

Everything lives in `sunda.js` (about 560 lines):

```text
.snd source
    |
Lexer        tokens
    |
Parser       AST
    |
Interpreter  walks the AST, with scoped environments for functions
```

| File | Purpose |
|---|---|
| `sunda` | The `sunda x.snd` command (bash wrapper) |
| `sunda.js` | Lexer, parser, and interpreter |
| `install.sh` | Installs `sunda` into `/usr/local/bin` |
| `bahasa.snd` | Main example |
| `contoh/` | Eight examples, all in loma Sundanese, all tested |
| `tes/` | Automated interpreter tests |

### Keywords

| Loma (primary) | Meaning | Formal / older alias |
|---|---|---|
| `tempo` | print | `tinggalikeun`, `tulis` |
| `mun` | if | `lamun` |
| `lain` | else (`lain mun` = else if) | - |
| `salila` | while loop | - |
| `keur` ... `dina` | for each ... in a list or string | - |
| `teu` | not | `henteu` |
| `jeung` | and | - |
| `atawa` | or | - |
| `bener` | true | - |
| `salah` | false | - |
| `nanya` | ask for input | `tanya` |
| `mimiti` | begin block | `mimitian` |
| `beres` | end block | `rengse` |
| `eureun` | break out of a loop | `berenti` |
| `lanjut` | continue | `lajeng` |
| `jieun` | define function | `gawe` |
| `balik` | return a value from a function | - |
| `euweuh` | empty / null | `kosong` |
| `aya` | declare variable | - |
| `urang` | I (loma) | - |
| `maneh` | you (loma) | - |

### Built-in functions

| Function | What it does |
|---|---|
| `nanya("...")` | Print the prompt, read one line of input, return it as a string |
| `panjang(x)` | Length of a string or list |
| `tulisan(x)` | Convert a value to its string form (`bener`, `salah`, `euweuh`, lists) |
| `wilangan(x)` | Convert to an integer, truncating any fraction (alias `angka`) |
| `desimal(x)` | Convert to a decimal number, keeping the fraction |
| `daptar(a, b, ...)` | Build a list from the arguments |
| `acak(n)` | Random integer from 0 up to `n - 1` |
| `acak(a, b)` | Random integer from `a` to `b`, both included |

## Tests

```bash
node --test tes/*.test.js
```

The tests run the non-interactive examples, a stdin calculator, and the behavior of `nanya` at end of input: the program stops with an error message instead of looping forever. A second test file checks that every keyword and built-in used by the examples is documented in this README, so the examples and the documentation cannot drift apart.

## Limitations

- A small interpreter for learning and experimenting with language design, not for production applications.
- No modules, file access, or networking from inside `.snd` programs. The legacy `pake` statement is accepted as a no-op so older files do not break.
- Requires Node.js to run.

## License

MIT. See [LICENSE](LICENSE).
