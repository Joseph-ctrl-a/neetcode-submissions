class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        const WORDS = strs.length
        const CHARS = strs[0].length
        let char = 0
        while (char < CHARS) {
            let currChar = strs[0][char]
            if (!strs.every(word => word[char] === currChar)) break
            char++
        }
        return strs[0].slice(0, char)
    }
}
