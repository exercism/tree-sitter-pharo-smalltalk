# tree-sitter-pharo-smalltalk

This is a [tree-sitter](https://tree-sitter.github.io/) grammar for Pharo Smalltalk, as written in the Tonel files of [Exercism's Pharo Smalltalk track](https://github.com/exercism/pharo-smalltalk). Exercism's [representer](https://github.com/exercism/representer) uses it to group solutions that differ only in formatting and names.

## What it covers

The grammar parses Tonel 1.0 and 2.0 files (`*.class.st` and `*.extension.st`), as written by Pharo 11 and later:

- the `Class { ... }`, `Trait { ... }` and `Extension { ... }` headers, written in STON
- method definitions such as `Foo class >> at: index put: value [ ... ]`, with an optional `{ #category : ... }` before each one
- pragmas, temporaries, assignments and returns
- unary, binary and keyword messages with Smalltalk's precedence rules, and cascades
- blocks, dynamic arrays (`{ a. b }`), literal arrays (`#(1 $a foo #(2))`) and byte arrays (`#[1 2 3]`)
- numbers in every Pharo form (`-7`, `3.14`, `1e10`, `16rFF`, `1.5s2`), strings, characters and symbols

The grammar parses a superset of Pharo, so it accepts some code that Pharo's compiler rejects. It doesn't parse the older chunk format (`.st` files that separate methods with `!`) or binding literals such as `#{Foo}`.

## Building and testing

```sh
npx tree-sitter-cli@0.25.10 generate
npx tree-sitter-cli@0.25.10 test
```

The tests are in `test/corpus/`. The generated parser in `src/` is committed, and CI checks that it matches `grammar.js`.

## Licence

MIT. See [LICENSE](LICENSE).
