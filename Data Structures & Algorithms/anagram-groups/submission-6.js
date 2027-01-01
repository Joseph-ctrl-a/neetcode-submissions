class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const hash = word => {
            const hashedWord = Array.from({length: 26}, () => 0)
            for (const char of word) {
                hashedWord[char.charCodeAt(0) - 97]++
            }
            return hashedWord.join('@')
        }

        const anagrams = new Map()
        for (const word of strs) {
            const hashedWord = hash(word)
            if (!anagrams.has(hashedWord)) anagrams.set(hashedWord, [])
            anagrams.get(hashedWord).push(word)
        }
        return [...anagrams.values()]
    }
}
