# 特殊方法
a = 10
b = 100
c = a + b
print(c)    # 110

num = a.__add__(b)
print(num)  # 110

class Student:
    def __init__(self,name,age):
        self.name = name
        self.age = age

    def __add__(self, other):
        return self.name + other.name,self.age + other.age

    def __len__(self):
        return len(self.name)

stu1 = Student('张三',30)
stu2 = Student('李四',20)
s1 = stu1 + stu2     # 实现两个对象的加法运算（在Student类中编写__add__()特殊方法）
print(s1)   # ('张三李四', 50)

s2 = stu1.__add__(stu2)
print(s2)   # ('张三李四', 50)
print(len(stu1))    # 2

