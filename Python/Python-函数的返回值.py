# 函数返回值
def fun(num):
    odd=[]  # 存奇数
    even=[] # 存偶数
    for i in num:
        if i%2:
            odd.append(i)
        else:
            even.append(i)
    return odd,even
print(fun([10,20,53,23,79,46,48]))  # ([53, 23, 79], [10, 20, 46, 48])

# 判断原理
print(bool(0))  # False
print(bool(8))  # True


# 如果函数没有返回值，return可以省略不写
def f1():
    print('Hello world')
f1()     # Hello world


def f2():
    return 'Hello world'
s = f2()
print(s)    # Hello world
print(f2())     # Hello world


# 函数有返回值，如果是多个，返回的结果为元组
def f3():
    return 'Hello','world'
print(f3())     # ('Hello', 'world')
