class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map()

        for (const [i, num ]of nums.entries()) {
            const lookingFor = target - num
            if (seen.has(lookingFor)) return [seen.get(lookingFor), i]
            seen.set(num, i)
        }
    }
}
