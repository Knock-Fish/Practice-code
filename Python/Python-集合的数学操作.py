s1 = {10, 20, 30, 40}
s2 = {20, 30, 40, 60}
# 交集
print(s1.intersection(s2))  # {40, 20, 30}
print(s1 & s2)  # intersection() 与 & 等价

# 并集
print(s1.union(s2)) # {40, 10, 20, 60, 30}
print( s1 | s2) # union() 与 | 等价

# 差集
print(s1.difference(s2))    # {10}
print(s2.difference(s1))    # {60}
print(s1 - s2)  # difference() 与 - 等价

# 对称差集
print(s1.symmetric_difference(s2))  # {10, 60}
print(s1 ^ s2)  # symmetric_difference() 与 ^ 等价

