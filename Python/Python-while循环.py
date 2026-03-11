# while循环
a = 0
while a < 10:   # 判断条件表达式
    print(a)    # 执行条件体
    a += 1

# 1 到 100 的偶数和
num = 1
con = 0
while num <= 100:
    if num % 2 == 0:
        con += num
    num += 1
print(con)