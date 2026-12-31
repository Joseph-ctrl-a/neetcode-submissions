class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const characters = Array.from({length: 26}, () => 0)
        
        if (s.length !== t.length) return false

        let i = 0

        while (i < s.length) {
            const sIndex = s[i].charCodeAt(0) - 97
            const tIndex = t[i].charCodeAt(0) - 97

            characters[sIndex]++
            characters[tIndex]--
            i++
        }
        return characters.every(num => !num)
    }
}