class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}  # char -> most recent index
        left = 0
        max_len = 0

        for right, char in enumerate(s):
            # If char was seen inside the current window, shrink from the left
            if char in last_seen and last_seen[char] >= left:
                left = last_seen[char] + 1

            last_seen[char] = right
            max_len = max(max_len, right - left + 1)

        return max_len