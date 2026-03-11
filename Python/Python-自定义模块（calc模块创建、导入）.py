import calc     # 导入模块所有
print(calc.add(10,20))
print(calc.sub(100,50))

from calc import add    # 导入模块指定内容
print(calc.add(30,50))

