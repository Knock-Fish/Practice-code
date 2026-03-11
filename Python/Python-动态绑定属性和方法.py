# 动态绑定属性和方法
class Student:
    def __init__(self,name,age):
        self.name = name
        self.age = age
    def say(self):
        print(self.name + 'Hello')

stu1 = Student('张三',20)
stu2 = Student('李四',30)
stu1.sex = '男'  # 动态绑定属性
print(stu1.name,stu1.age,stu1.sex)  # 张三 20 男
print(stu2.name,stu2.age)   # 李四 30

def show():
    print('定义在类之外的函数')
stu1.show = show    # 动态绑定方法
stu1.show()     # 定义在类之外的函数
