# 对象的创建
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
# 在类之外定义的def称为函数，在类之内定义的def称为方法
def S():
    print('Hello')

# 创建类的对象
C = Cls('张三',20)
C.local()   # 城市
Cls.local(C)    # 城市
print(C.name)   # 张三
print(C.age)    # 20



