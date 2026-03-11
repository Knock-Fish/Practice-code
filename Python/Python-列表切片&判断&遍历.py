# 列表切片
lis = list([10, 20, 30, 40 ,50 ,60, 70 ,80])
# 默认步长为 1
print(lis[1:6])     # [20, 30, 40, 50, 60]
print(lis[1:6:])     # [20, 30, 40, 50, 60]

# start = 1，stop = 6，step = 2
print(lis[1:6:2])   # [20, 40, 60]

# start默认，stop = 6，step = 2
print(lis[:6:2])    # [10, 30, 50]

# start = 1，stop默认，step = 2
print(lis[1::2])    # [20, 40, 60, 80]

# start默认，stop默认，step = 2
print(lis[::2])     # [10, 30, 50, 70]

# start = 6，stop = 0，step = -1
print(lis[6:0:-1])  # [70, 60, 50, 40, 30, 20]

# start = 6，stop = 0， step = 负数
print(lis[6::-1])  # [70, 60, 50, 40, 30, 20, 10]
print(lis[6::-3])  # [70, 40, 10]


# 判断指定元素在列表中是否存在
a = list(['Hello', 123, 'world', 'abc', 555])
print('abc' in a)   # True
print('123' in a)   # False
print('Hello' not in a) # False
print('Python' not in a)    # True

# 列表遍历
j = list(['Hello', 123, 'world', 'abc', 555])
for i in j:
    print(i)
