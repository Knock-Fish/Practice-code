# 多态的实现
class Animal(object):
    def eat(self):
        print('吃东西')

class Cat(Animal):
    def eat(self):
        print('猫吃鱼...')

class Dog(Animal):
    def eat(self):
        print('狗吃骨头...')

class Person(object):
    def eat(self):
        print('人吃五谷杂粮')

# 定义调用函数
def fun(obj):
    obj.eat()

# 调用函数
fun(Cat())  # 猫吃鱼...
fun(Dog())  # 狗吃骨头...
fun(Animal())   # 吃东西
#------------------
fun(Person())   # 人吃五谷杂粮











