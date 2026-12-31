class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const n = nums.length
        const prefix = Array.from({length: n}, () => 1)
        let pre = 1
        for (let i = 0; i < n; i++) {
            prefix[i] = pre
            pre *= nums[i]
        }
        let postfix = 1
        for (let i = n - 1; i >= 0; i--) {
            prefix[i] *= postfix
            postfix *= nums[i]
        }
        return prefix
    }
}
