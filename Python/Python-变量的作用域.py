# 变量的作用域
def f1():
# 在函数内部定义的变量称为局部变量，其作用范围在函数内部
    name = '张三'
    print(name)
f1()    # 张三
# 局部变量只能在函数内部调用
#print(name)    NameError: name 'name' is not defined

def f2():
    global str  # 局部变量使用global声明，这个变量实际上就变成了全局变量
    str = 'Python'
    print(str)
f2()    # Python
print(str)  # Python


# 在函数外部定义的变量称为全局变量，其作用范围函数内外都可调用
num = 123
def f3():
    print(num)
f3()    # 123
print(num)  # 123





