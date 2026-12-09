def count_squares(grid):
    rows, cols = len(grid), len(grid[0])

    def tree(r, c):
        # Harita dışındaysa veya ağaç değilse False
        return 0 <= r < rows and 0 <= c < cols and grid[r][c] == '#'

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != '#':
                continue
            for a in range(1, max(rows, cols)):
                for b in range(0, max(rows, cols)):
                    if (tree(r + a, c + b) and           # P2
                        tree(r + a + b, c + b - a) and   # P3
                        tree(r + b, c - a)):             # P4
                        count += 1
    return count


with open("inputs/input.txt") as f:
    grid = f.read().split()

print(count_squares(grid))