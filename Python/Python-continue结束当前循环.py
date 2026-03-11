# continue语句
for i in range(1, 101):
    if i % 2 != 0:  # 循环到不是偶数则结束当前循环
        continue
    print(i)


a = 0
while a <= 100:
    a += 1
    if a % 2 != 0:
        continue
    print(a)

