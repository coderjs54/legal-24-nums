import fs from 'fs';

const PRECISION = 1e-7;

function isLegalNums(nums) {
  const length = nums.length;
  if (length === 1) {
    return Math.abs(nums[0] - 24.0) < PRECISION;
  }

  for (let i = 0; i < length; i++) {
    for (let j = 0; j < length; j++) {
      if (i === j) continue;

      const next = [];
      for (let k = 0; k < length; k++) {
        if (i !== k && j !== k) {
          next.push(nums[k]);
        }
      }

      const m = nums[i];
      const n = nums[j];

      if (m <= n) {
        next.push(m + n);
        if (isLegalNums(next)) return true;
        next.pop();

        next.push(m * n);
        if (isLegalNums(next)) return true;
        next.pop();
      }

      next.push(m - n);
      if (isLegalNums(next)) return true;
      next.pop();

      if (Math.abs(n) > PRECISION) {
        next.push(m / n);
        if (isLegalNums(next)) return true;
        next.pop();
      }
    }
  }

  return false;
}

function getAllLegalNums(start, end) {
  const allNums = [];

  for (let n1 = start; n1 <= end; n1++) {
    for (let n2 = n1; n2 <= end; n2++) {
      for (let n3 = n2; n3 <= end; n3++) {
        for (let n4 = n3; n4 <= end; n4++) {
          allNums.push([n1, n2, n3, n4]);
        }
      }
    }
  }

  return allNums.filter(nums => {
    const f64Nums = nums.map(n => Number(n));
    return isLegalNums(f64Nums);
  });
}

function genResultsFile(results, start, end) {
  const fileName = `legal_nums_from_${start}_to_${end}.json`;
  const contents = JSON.stringify(results);
  fs.writeFileSync(fileName, contents);
  return fileName;
}

export { isLegalNums, getAllLegalNums, genResultsFile };
