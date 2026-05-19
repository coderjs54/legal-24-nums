# legal-24-nums (Node.js 版本)

一个能够统计出指定范围数字内的所有能够通过加减乘除计算得到24点的组合的程序 (A tool that can count all combinations of numbers within a specified range that can be calculated to 24 using addition, subtraction, multiplication, and division.)

## 功能特点

- 自动查找指定范围内所有可以通过加减乘除计算得到 24 点的 4 个数字组合
- 支持将结果保存为 JSON 文件
- 灵活的命令行参数配置

## 安装依赖

```bash
npm install
```

## 使用方法

### 运行

默认查找 1 到 10 之间的组合：

```bash
npm start
```

或直接使用 node：

```bash
node main.js
```

### 命令行参数

- `-h, --help` - 查看帮助信息
- `-s, --start <START>` - (Start number)（起始数字）（默认：1）
- `-e, --end <END>` - (End number)（结束数字）（默认：10）
- `-f, --file` - (Generate result file)（生成结果文件）

## 示例

### 直接使用

```bash
# 查找1到10之间的组合
node main.js --start 1 --end 10

# 查找1到20之间的组合并将结果写入文件
node main.js --start 1 --end 20 --file
```

### 全局安装使用

```bash
npm install -g .

# 在任意目录下运行命令
legal-24-nums --start 1 --end 10
legal-24-nums --start 1 --end 20 --file
```

## 基准测试

性能基准测试结果：

| 测试场景 | 平均耗时 |
|---------|---------|
| getAllLegalNums 1-10 | 11.13 ms |
| getAllLegalNums 1-13 | 30.52 ms |
| getAllLegalNums 1-15 | 56.49 ms |

## 项目结构

- `lib.js` - 核心库函数
- `main.js` - 命令行入口
- `benchmark.js` - 使用 benchmark.js 的基准测试
- `run-benchmark.js` - 快速获取平均耗时的基准测试脚本
- `package.json` - 项目配置
