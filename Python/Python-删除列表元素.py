# 删除列表元素
# remove()
lis1 = ['abc', 'Hello', 123, 'world', 'Python','abc']
lis1.remove('abc')   # 相同元素只删除第一个
lis1.remove(123)
print(lis1)  # ['Hello', 'world', 'Python', 'abc']

# pop()
lis2 = [10, 20, 30, 40, 50, 60, 70, 80]
lis2.pop(3) # 删除索引为 3 的元素
lis2.pop()  # 不指定默认删除最后一个元素
print(lis2) # [10, 20, 30, 50, 60, 70]

# 切片
a = [1, 2, 3, 4, 5, 6, 7]
b = a[1:3]
a[1:5] = []
print(b)    # [2, 3]
print(a)    # [1, 6, 7]

# clear()清除列表
A = ['a', 'b', 'c', 'd', 'e']
A.clear()
print(A)    # []

#del 删除列表
B = [10, 20, 30, 40 ,50, 60]
del B
print(B)    # NameError: name 'B' is not defined







