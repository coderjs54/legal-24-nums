#!/usr/bin/env node
import { Command } from 'commander';
import { getAllLegalNums, genResultsFile } from './lib.js';

const program = new Command();

program
  .name('legal-24-nums')
  .description('一个能够统计出指定范围数字内的所有能够通过加减乘除计算得到24点的组合的程序 (A tool that can count all combinations of numbers within a specified range that can be calculated to 24 using addition, subtraction, multiplication, and division.)')
  .version('0.2.0');

program
  .option('-s, --start <start>', '(Start number)（起始数字）', '1')
  .option('-e, --end <end>', '(End number)（结束数字）', '10')
  .option('-f, --file', '(Generate result file)（生成结果文件）');

program.parse();

const options = program.opts();
const start = parseInt(options.start, 10);
const end = parseInt(options.end, 10);
const genFile = options.file;

const startTime = Date.now();
const results = getAllLegalNums(start, end);
const elapsed = Date.now() - startTime;

console.log(
  `在${start}到${end}之间共找到${results.length}个组合。(Find ${results.length} combinations between ${start} and ${end}.)`
);
console.log(
  `共花费${elapsed}毫秒。(It tooks ${elapsed}ms total.)`
);

if (genFile) {
  try {
    const fileName = genResultsFile(results, start, end);
    console.log(
      `结果已保存到${fileName}文件中。(Results has been saved into ${fileName}.)`
    );
  } catch (error) {
    console.log('文件保存失败，请重试。(Generate file failed! please try again.)');
  }
}
