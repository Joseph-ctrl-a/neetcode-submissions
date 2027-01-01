class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let majority = nums[0]
        let lives = 0 
        for (const num of nums) {
            if (num === majority) {
                lives++
            }
            if (num !== majority) {
                lives--
            }
            if (lives === 0) {
                majority = num
                lives++
            }
        }
        return majority
    }
}
