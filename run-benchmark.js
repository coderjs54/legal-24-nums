import { getAllLegalNums } from './lib.js';

function benchmark(name, fn, iterations = 100) {
  const times = [];
  
  for (let i = 0; i < iterations; i++) {
    const start = Date.now();
    fn();
    const end = Date.now();
    times.push(end - start);
  }
  
  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  return avg;
}

console.log('Running benchmarks...\n');

const avg1_10 = benchmark('1-10', () => getAllLegalNums(1, 10), 100);
const avg1_13 = benchmark('1-13', () => getAllLegalNums(1, 13), 100);
const avg1_15 = benchmark('1-15', () => getAllLegalNums(1, 15), 100);

console.log('| 测试场景 | 平均耗时 |');
console.log('|---------|---------|');
console.log(`| getAllLegalNums 1-10 | ${avg1_10.toFixed(2)} ms |`);
console.log(`| getAllLegalNums 1-13 | ${avg1_13.toFixed(2)} ms |`);
console.log(`| getAllLegalNums 1-15 | ${avg1_15.toFixed(2)} ms |`);
