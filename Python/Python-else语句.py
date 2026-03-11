# else 语句
for i in range(3):
    password = int(input('请输入密码：'))
    if password == 12345:
        print('密码正确')
        break
    else:
        print('密码错误，请重新输入！')
else:
    print('对不起，三次密码均输入错误！')


a = 0
while a < 3:
    password = int(input('请输入密码：'))
    if password == 12345:
        print('密码正确')
        break
    else:
        print('密码错误，请重新输入！')
        a += 1
else:
    print('对不起，三次密码均输入错误！')
