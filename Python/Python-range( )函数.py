# range(stop)
a = range(10)
print(a)    # range(0, 10)
print(list(a))  # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# range(start, stop)
b = range(5, 11)
print(b)    # range(5, 11)
print(list(b))  # [5, 6, 7, 8, 9, 10]

# range(start, stop, step)
c = range(1, 10, 2)
print(c)    # range(1, 10, 2)   步长为 2
print(list(c))  # [1, 3, 5, 7, 9]


# in 与 not in 可以判断整数序列是否存在（不存在）指定的整数
num = range(1, 10, 3)
print(list(num))    # [1, 4, 7]
print(9 in num)     # False 9 不在当前num这个整数序列中
print(4 in num)     # True 4 在当前num这个整数序列中

print(5 not in num)     # True
print(7 not in num)     # False
