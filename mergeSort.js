/**
 * @param {number[]} arr - Unsorted array
 * @returns {number[]} Sorted array
 */
function mergeSort(arr) {
  // Array of length 1 is sorted
  if (arr.length === 1 || arr.length === 0) {
    return arr;
  }

  let [left, right] = splitArray(arr);

  return merge(mergeSort(left), mergeSort(right));
}

/**
 * @param {number[]} left
 * @parram {number[]} right
 * @returns {number[]} Merged array
 */
function merge(left, right) {
  let result = [];
  while (left.length != 0 || right.length != 0) {
    if (left[0] > right[0] || left.length === 0) {
      result.push(...right.splice(0, 1));
      continue;
    }
    result.push(...left.splice(0, 1));
  }

  return result;
}

/**
 * @param {number[]} array
 * @returns (number[][])
 */
function splitArray(array) {
  const idx = Math.floor(array.length / 2);
  return [array.slice(0, idx), array.slice(idx)];
}

export { mergeSort as sort };
