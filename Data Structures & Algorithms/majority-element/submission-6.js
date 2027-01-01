class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let majority = nums[0]
        let lives = 0 
        for (const num of nums) {
            if (lives === 0) {
                majority = num
            }
            lives += num === majority ? 1 : -1
        }
        return majority
    }
}
