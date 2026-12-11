#!/usr/bin/env python3
"""password_generator.py

Generate strong, random passwords using the secrets module.

Usage:
    python password_generator.py                  # 16 chars, all character sets
    python password_generator.py --length 24
    python password_generator.py --count 5 --no-symbols
"""

import argparse
import secrets
import string

LOWER = string.ascii_lowercase
UPPER = string.ascii_uppercase
DIGITS = string.digits
SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?"


def generate_password(length: int, use_symbols: bool) -> str:
    pools = [LOWER, UPPER, DIGITS] + ([SYMBOLS] if use_symbols else [])
    alphabet = "".join(pools)

    # Guarantee at least one character from every pool, then fill the rest.
    chars = [secrets.choice(pool) for pool in pools]
    chars += [secrets.choice(alphabet) for _ in range(length - len(chars))]

    # Shuffle without using the (non-crypto) random module.
    for i in range(len(chars) - 1, 0, -1):
        j = secrets.randbelow(i + 1)
        chars[i], chars[j] = chars[j], chars[i]

    return "".join(chars)


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate secure random passwords.")
    parser.add_argument("-l", "--length", type=int, default=16,
                        help="password length (default: 16)")
    parser.add_argument("-c", "--count", type=int, default=1,
                        help="how many passwords to print (default: 1)")
    parser.add_argument("--no-symbols", action="store_true",
                        help="exclude special characters")
    args = parser.parse_args()

    if args.length < 8:
        parser.error("length must be at least 8")

    for _ in range(args.count):
        print(generate_password(args.length, not args.no_symbols))


if __name__ == "__main__":
    main()
