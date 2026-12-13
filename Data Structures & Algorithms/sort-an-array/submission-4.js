class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {

        
        function merge(left, mid, right) {

            const leftArr = nums.slice(left, mid + 1) 
            const rightArr = nums.slice(mid + 1, right + 1) 

            let l = 0
            let r = 0
            let i = left

            while (l < leftArr.length && r < rightArr.length) {
                const numL = leftArr[l]
                const numR = rightArr[r]

                if (numL <= numR) {
                    nums[i] = numL
                    l++
                } else {
                    nums[i] = numR
                    r++
                }
                i++
            }
            while (l < leftArr.length) {
                nums[i] = leftArr[l]
                i++
                l++
            }
            while (r < rightArr.length) {
                nums[i] = rightArr[r]
                i++
                r++
            }
        }

        function mergeSort(left, right) {
            if (left >= right) return


            const midPoint = Math.floor((left + right) / 2)
            mergeSort(left, midPoint)
            mergeSort(midPoint + 1, right)


            merge(left, midPoint, right)
        }
        mergeSort(0, nums.length - 1)
        return nums
    }
}
