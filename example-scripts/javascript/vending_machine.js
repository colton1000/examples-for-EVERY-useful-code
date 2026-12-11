#!/usr/bin/env node
/**
 * vending_machine.js
 * A small vending machine simulation in plain JavaScript (Node.js).
 * Demonstrates classes, encapsulated state and handling money in cents
 * instead of floating-point dollars.
 *
 * Run it with:
 *   node vending_machine.js
 */

const COIN_VALUES = {
  nickel: 5,
  dime: 10,
  quarter: 25,
  dollar: 100,
};

class VendingMachine {
  constructor(items) {
    this.items = items.map((item) => ({ ...item }));
    this.creditCents = 0;
    this.message = 'INSERT COIN';
  }

  insertCoin(coin) {
    const value = COIN_VALUES[coin];
    if (value === undefined) {
      this.message = `REJECTED ${coin.toUpperCase()}`;
      return;
    }
    this.creditCents += value;
    this.message = `CREDIT $${this.money(this.creditCents)}`;
  }

  select(code) {
    const item = this.items.find((entry) => entry.code === code);
    if (!item) return this.fail('INVALID CODE');
    if (item.stock === 0) return this.fail('SOLD OUT');
    if (this.creditCents < item.priceCents) {
      return this.fail(`PRICE $${this.money(item.priceCents)}`);
    }
    item.stock -= 1;
    this.creditCents -= item.priceCents;
    this.message = `DISPENSED ${item.name.toUpperCase()}`;
  }

  refund() {
    if (this.creditCents === 0) {
      this.message = 'NO CREDIT';
      return;
    }
    const change = this.money(this.creditCents);
    this.creditCents = 0;
    this.message = `REFUND $${change}`;
  }

  fail(reason) {
    this.message = reason;
  }

  money(cents) {
    return (cents / 100).toFixed(2);
  }

  status() {
    return `${this.message.padEnd(22)} | credit: $${this.money(this.creditCents)}`;
  }

  stockReport() {
    return this.items
      .map((item) => `${item.code} ${item.name.padEnd(10)} $${this.money(item.priceCents)} x${item.stock}`)
      .join('\n');
  }
}

const machine = new VendingMachine([
  { code: 'A1', name: 'Cola', priceCents: 150, stock: 2 },
  { code: 'A2', name: 'Chips', priceCents: 125, stock: 1 },
  { code: 'B1', name: 'Chocolate', priceCents: 200, stock: 0 },
]);

console.log('--- Vending machine demo ---\n');
console.log('Stock:');
console.log(machine.stockReport());
console.log();

const session = [
  () => machine.insertCoin('quarter'),
  () => machine.insertCoin('quarter'),
  () => machine.insertCoin('dollar'),
  () => machine.select('A2'),
  () => machine.select('B1'),
  () => machine.select('A1'),
  () => machine.insertCoin('penny'),
  () => machine.refund(),
];

for (const action of session) {
  action();
  console.log(machine.status());
}

console.log('\nRemaining stock:');
console.log(machine.stockReport());
