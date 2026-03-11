# 方法重写
class Person(object):   # Person继承object类
    def __init__(self,name,age):
        self.name = name
        self.age = age
    def info(self):
        print('姓名：{0}，年龄：{1}'.format(self.name,self.age))

class Student(Person):
    def __init__(self,name,age,stu_no):
        super().__init__(name,age)
        self.stu_no = stu_no
    def info(self):
        # super().info()  同下
        super(Student, self).info()
        print('学号：%s'%self.stu_no)

class Teacher(Person):
    def __init__(self,name,age,teachofyear):
        super().__init__(name,age)
        self.teachofyear = teachofyear
    def info(self):
        super(Teacher, self).info()
        print('教龄：%s'%self.teachofyear)

stu = Student('张三',20,'1001')
teacher = Teacher('李四',34,11)
stu.info()  #   姓名：张三，年龄：20 学号：1001
teacher.info()  # 姓名：李四，年龄：34 教龄：11
