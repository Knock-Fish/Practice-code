# 两个集合是否相等
s1 = {10, 20, 30, 40, 50}
s2 = {30, 40, 50, 60 ,70}
print(s1 == s2)     # False
print(s1 != s2)     # True


s1 = {1, 2, 3, 4, 5}
s2 = {1, 2, 3}
s3 = {1, 2, 9}
s4 = {10, 20, 30}
# 一个集合是否是另一个集合的子集
print(s2.issubset(s1))  # True
print(s3.issubset(s1))  # False
# 一个集合是否是另一个集合的超集
print(s1.issuperset(s2))    # True
print(s1.issuperset(s3))    # False
# 两个集合是否含有交集
print(s2.isdisjoint(s3))    # False
print(s2.isdisjoint(s4))    # True  没有交集为True

