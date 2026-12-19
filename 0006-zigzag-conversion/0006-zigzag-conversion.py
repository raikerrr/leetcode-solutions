class Solution:
    def convert(self, s: str, numRows: int) -> str:
        # Edge case: no zigzag needed
        if numRows == 1 or numRows >= len(s):
            return s

        rows = [[] for _ in range(numRows)]
        current_row = 0
        step = 1  # 1 means going down, -1 means going up

        for char in s:
            rows[current_row].append(char)

            # Reverse direction at the top or bottom row
            if current_row == 0:
                step = 1
            elif current_row == numRows - 1:
                step = -1

            current_row += step

        return "".join("".join(row) for row in rows)