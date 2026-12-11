# Example Scripts

A small collection of self-contained example programs, one per language, each
doing something different. There are no external dependencies and no build
system required &mdash; every example can be run from its own folder.

## Contents

| Folder        | Language   | What the example does                                            |
| ------------- | ---------- | ---------------------------------------------------------------- |
| `ruby/`        | Ruby       | Counts word frequencies in a text and prints the top words       |
| `rust/`        | Rust       | Finds the longest Collatz chain below a limit                    |
| `go/`          | Go         | Runs a concurrent worker pool with goroutines and channels       |
| `python/`      | Python     | Generates secure random passwords with `secrets`                 |
| `html/`        | HTML       | A semantic recipe page (lists, table, details, form, inline SVG)  |
| `javascript/`  | JavaScript | Simulates a vending machine (classes, state, money in cents)      |
| `css/`         | CSS        | An animated, responsive profile card with a demo page            |
| `typescript/`  | TypeScript | A generic LRU cache with a small demo                             |
| `java/`        | Java       | A bank account hierarchy with interest, fees and overdraft       |

```
example-scripts/
├── .gitignore
├── README.md
├── ruby/word_frequency.rb
├── rust/collatz.rs
├── go/worker_pool.go
├── python/password_generator.py
├── html/index.html
├── javascript/vending_machine.js
├── css/style.css
├── css/demo.html
├── typescript/lru_cache.ts
└── java/BankDemo.java
```

---

## Ruby &mdash; word frequency counter

`ruby/word_frequency.rb` splits text into words and counts occurrences using
`Enumerable#tally`, then prints the most common words. Demonstrates string
scanning, sorting by multiple keys and formatting output.

```sh
cd ruby
ruby word_frequency.rb                # built-in sample text
ruby word_frequency.rb poem.txt 5      # top 5 words from a file
```

## Rust &mdash; Collatz chain finder

`rust/collatz.rs` computes the Collatz sequence length for every number up to a
limit and reports which starting number has the longest chain. Demonstrates
functions, a `while` loop, pattern-friendly `if` expressions and parsing
command-line arguments.

```sh
cd rust
rustc collatz.rs -o collatz
./collatz            # Windows: .\collatz.exe
./collatz 500000
```

## Go &mdash; concurrent worker pool

`go/worker_pool.go` spins up a pool of workers connected by buffered channels.
Each worker "processes" a job with a random delay and reports the result.
Demonstrates goroutines, channels, `sync.WaitGroup` and `flag` configuration.

```sh
cd go
go run worker_pool.go
go run worker_pool.go -workers 8 -jobs 20
```

## Python &mdash; password generator

`python/password_generator.py` builds passwords from lowercase, uppercase,
digits and symbols using the cryptographically secure `secrets` module. It
guarantees at least one character from each set, shuffles securely and supports
command-line options via `argparse`.

```sh
cd python
python password_generator.py
python password_generator.py --length 24
python password_generator.py --count 5 --no-symbols
```

## HTML &mdash; recipe page

`html/index.html` is a semantic recipe page: headings, navigation, unordered
and ordered lists, a figure with an inline SVG illustration, a `<details>`
element, a nutrition table and a comment form with labels. Open it directly in
a browser.

## JavaScript &mdash; vending machine

`javascript/vending_machine.js` models a vending machine as a class: insert
coins, select items, handle sold-out and insufficient-credit cases, and refund
change. Money is tracked in cents to avoid floating-point rounding errors, and
a scripted session at the bottom exercises every behavior.

```sh
cd javascript
node vending_machine.js
```

## CSS &mdash; animated profile card

`css/style.css` styles the card in `css/demo.html` using custom properties,
flexbox, grid centering, gradients, hover transitions, a keyframe animation and
a responsive media query. Open `css/demo.html` in a browser to see it.

## TypeScript &mdash; typed LRU cache

`typescript/lru_cache.ts` implements a generic `LRUCache<K, V>` on top of `Map`
insertion order: `get` refreshes an entry and `set` evicts the least recently
used one when the capacity is exceeded. The demo logs the cache contents after
each operation.

```sh
cd typescript
npx ts-node lru_cache.ts
# or
npx tsc lru_cache.ts --target ES2020
node lru_cache.js
```

## Java &mdash; bank accounts

`java/BankDemo.java` defines an abstract `Account` with deposit/withdraw logic
and a transaction history, plus `SavingsAccount` (monthly interest) and
`CheckingAccount` (per-withdrawal fee, overdraft limit, monthly fee). The demo
shows an allowed overdraft and a declined withdrawal, then prints statements.

```sh
cd java
javac BankDemo.java
java BankDemo
```

---

## Notes

- Scripts use only their language's standard library.
- `css/demo.html` is the preview page for the CSS example.
- Build artifacts, compiled output and editor/OS files are ignored by `.gitignore`.
