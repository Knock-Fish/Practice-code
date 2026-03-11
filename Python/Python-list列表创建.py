# list列表
# 使用[]创建列表
lis1 = ['Hello', 2, '123', 10]
print(lis1[-3])     # 2 通过索引查找列表元素

# 使用内置函数list()创建列表
lis2 = list(['World', 'abc', 15])
print(lis2[2])  # 15
# 索引号从 0 开始


lis = list(['Hello', 'a', 123, 'b', 'Hello', '456'])
print(lis.index(123))   # 2
print(lis.index('Hello'))   # 0 存在相同元素则返回相同元素的第一个元素索引
print(lis.index('Hello', 1, 5)) # 4 查询指定索引号从1 到 5（不包括5）的元素

