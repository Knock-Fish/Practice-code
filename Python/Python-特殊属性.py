# 特殊属性
class A:
    pass
class B:
    pass
class C(B,A):
    def __init__(self,name,age):
        self.name = name
        self.age = age
class D(A):
    pass
# 创建C类的对象
x = C('张三',20)  # x 是 C 类型的一个实例对象
print(x.__dict__)   # 实例对象的属性字典 {'name': '张三', 'age': 20}
print(C.__dict__)   # {'__module__': '__main__', '__init__': <function C.__init__ at 0x000001A60E882820>, '__doc__': None}
print(x.__class__)  # <class '__main__.C'>
print(C.__bases__)  # C类的父类的元素      (<class '__main__.B'>, <class '__main__.A'>)
print(C.__base__)   # 类的基类      <class '__main__.B'>
print(C.__mro__)    # 类的层次结构    (<class '__main__.C'>, <class '__main__.B'>, <class '__main__.A'>, <class 'object'>)
print(A.__subclasses__())   # 子类的列表     [<class '__main__.C'>, <class '__main__.D'>]
print(C.__name__)   # C














