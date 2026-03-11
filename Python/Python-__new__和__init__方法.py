# __new__和__init__方法
class Person(object):
    def __new__(cls,*args,**kwargs):
        print('__new__被调用执行，cls的id值为{0}'.format(id(cls)))   # 5840
        obj = super().__new__(cls)
        print('创建的对象的id为：{0}'.format(id(obj)))  # 2512
        return obj

    def __init__(self,name,age):
        print('__init__被调用执行，self的id 值为：{0}'.format(id(self)))  # 2512
        self.name = name
        self.age = age

print('object这个类对象的id为：{0}'.format(id(object))) # 2256
print('Person这个类对象的id为：{0}'.format(id(Person))) # 5840

# 创建Person类的实例对象
p1 = Person('张三',20)
print('p1这个Person类的 实例对象id值为：{0}'.format(id(p1)))   # 2512







