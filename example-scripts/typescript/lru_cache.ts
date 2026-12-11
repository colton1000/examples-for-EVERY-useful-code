/**
 * lru_cache.ts
 * A typed Least Recently Used (LRU) cache built on Map's insertion order.
 *
 * Run with ts-node:
 *   npx ts-node lru_cache.ts
 *
 * Or compile and run with Node:
 *   npx tsc lru_cache.ts --target ES2020
 *   node lru_cache.js
 */

class LRUCache<K, V> {
  private readonly capacity: number;
  private readonly map = new Map<K, V>();

  constructor(capacity: number) {
    if (capacity <= 0) throw new RangeError('capacity must be positive');
    this.capacity = capacity;
  }

  get(key: K): V | undefined {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key)!;
    // Re-insert so this key becomes the most recently used entry.
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  set(key: K, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value as K;
      this.map.delete(oldest);
    }
  }

  get size(): number {
    return this.map.size;
  }

  keys(): K[] {
    // Oldest (least recently used) first.
    return [...this.map.keys()];
  }
}

// --- Demo ---
const cache = new LRUCache<string, number>(3);

cache.set('a', 1);
cache.set('b', 2);
cache.set('c', 3);
console.log('after a, b, c:', cache.keys()); // [ 'a', 'b', 'c' ]

cache.get('a'); // 'a' becomes the most recently used
console.log('after get(a): ', cache.keys()); // [ 'b', 'c', 'a' ]

cache.set('d', 4); // capacity exceeded: evicts 'b'
console.log('after set(d): ', cache.keys()); // [ 'c', 'a', 'd' ]

console.log('get(b):', cache.get('b')); // undefined (evicted)
console.log('get(d):', cache.get('d')); // 4
