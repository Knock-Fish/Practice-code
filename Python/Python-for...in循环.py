# for...in循环
for str in 'Python':
    print(str,end='') # end：不换行输出

# range() 产生一个整数序列，也是一个迭代对象
for i in range(10):
    print(i)

# 如果在循环体中不需要自定义变量，可将自定义变量写为“ _ ”
for _ in range(5):
    print('Hello world')


# 1 到 100 之间的偶数和
num = 0
for i in range(1, 101):
    if i % 2 == 0:
        num += i
print(num)