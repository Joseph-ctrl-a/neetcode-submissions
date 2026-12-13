class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let left = 0
        let right = nums.length - 1

        for (let i = 0; i <= right; i++) {

            const curr = nums[i]

            if (curr === 0) {
                [nums[left], nums[i]] = [nums[i], nums[left]]
                left++
            }
            
            if (curr === 2) {
                [nums[right], nums[i]] = [nums[i], nums[right]]
                right--
                i--
            }
        }
    }
}

