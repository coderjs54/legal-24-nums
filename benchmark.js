import Benchmark from 'benchmark';
import { getAllLegalNums } from './lib.js';

const suite = new Benchmark.Suite();

suite
  .add('getAllLegalNums 1-10', function() {
    getAllLegalNums(1, 10);
  })
  .add('getAllLegalNums 1-13', function() {
    getAllLegalNums(1, 13);
  })
  .add('getAllLegalNums 1-15', function() {
    getAllLegalNums(1, 15);
  })
  .on('cycle', function(event) {
    console.log(String(event.target));
  })
  .on('complete', function() {
    console.log('Fastest is ' + this.filter('fastest').map('name'));
  })
  .run({ 'async': true });
