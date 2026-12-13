var merge = function (nums1, m, nums2, n) {
  let p1 = m - 1;       // Pointer for the end of valid elements in nums1
  let p2 = n - 1;       // Pointer for the end of nums2
  let p = m + n - 1;    // Pointer for the end of the merged array in nums1

  // Fill nums1 from back to front by comparing the largest remaining elements
  while (p2 >= 0) {
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[p] = nums1[p1];
      p1--;
    } else {
      nums1[p] = nums2[p2];
      p2--;
    }
    p--;
  }
};