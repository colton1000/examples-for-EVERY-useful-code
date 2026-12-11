// collatz.rs
// Computes Collatz sequences and finds the starting number (below a limit)
// that produces the longest chain.
//
// Build & run:
//   rustc collatz.rs -o collatz
//   ./collatz            (default limit: 100000)
//   ./collatz 500000
//
// On Windows the binary is collatz.exe, run it as: .\collatz.exe

use std::env;

/// Number of steps until `n` reaches 1 using the Collatz rule:
/// even -> n / 2, odd -> 3n + 1.
fn collatz_length(mut n: u64) -> u64 {
    let mut steps = 0;
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        steps += 1;
    }
    steps
}

fn main() {
    let limit: u64 = env::args()
        .nth(1)
        .and_then(|arg| arg.parse().ok())
        .unwrap_or(100_000);

    let mut best_number = 1;
    let mut best_length = 0;

    for n in 1..=limit {
        let length = collatz_length(n);
        if length > best_length {
            best_length = length;
            best_number = n;
        }
    }

    println!("Searching 1..={limit}");
    println!("Longest Collatz chain starts at {best_number} with {best_length} steps.");
}
