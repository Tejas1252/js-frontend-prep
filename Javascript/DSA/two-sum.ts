/**
Two Sum:
Given an array of integers nums and an integer target, find the indices of two numbers whose sum equals the target.

Input:
nums = [2, 7, 11, 15]
target = 9

Output:
[0, 1]

Explanation: nums[0] + nums[1] = 2 + 7 = 9.

 */

const arr = [3, 2, 4];

function twoSum(arr: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(arr[i], i);
  }

  return [];
}

console.log(twoSum(arr, 6));

export {};

// Time complecity: O(logn)
// Space complecity: O(1)
