/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  if (nums.length === 0) return 0;

  let k = 1; // Write pointer for the next unique element (index 0 is always unique)

  for (let i = 1; i < nums.length; i++) {
    // Since the array is sorted, any element different from the previous one is unique
    if (nums[i] !== nums[i - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }

  return k;
};