# 类
class Cls:  # Cls为类的名称（类名）
    localhost = '地方'    # 直接写在类里的变量，称为类属性
    def __init__(self,name,age):
        self.name = name    # self.name称为实体属性，进行了一个赋值操作，将局部变量的name的值赋给实体属性
        self.age = age
    # 实例方法
    def local(self):
        print('城市')
    # 静态方法
    @staticmethod
    def method():
        print('使用staticmethod进行修饰，所以是静态方法')
    # 类方法
    @classmethod
    def cm(cls):
        print('使用classmethod进行修饰，所以是类方法')

# 静态方法的使用
print(Cls.method())   #使用staticmethod进行修饰，所以是静态方法

# 类方法的使用
print(Cls.cm())     # 使用classmethod进行修饰，所以是类方法

# 类属性的使用
C1 = Cls('张三',20)
C2 = Cls('李四',24)
#print(Cls.localhost)
print(C1.localhost)     # 地方
print(C2.localhost)     # 地方
Cls.localhost = '世界'
print(C1.localhost)     # 世界
print(C2.localhost)     # 世界



