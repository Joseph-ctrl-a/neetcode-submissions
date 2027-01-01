class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let right = nums.length - 1
        let left = 0  
        while (left <= right) {
            if (nums[left] === val) {
                [nums[left], nums[right]] = [nums[right], nums[left]]
                right--
            } else {
                left++
            }
        }
        return left 
    }
}

