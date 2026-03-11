# str()
name = '张三'
age = 18
print(type(name), type(age))    # name为str类型，age为int类型，类型不相同
# 可以使用 str() 转换为 str类型
print('我叫' + name + ',' ,'今年'+ str(age) + '岁')  # str类型和int类型连接时会报错，需要转换类型
print(type(str(age)))   # 转换 str类型

# int()
num = '123'
print(type(int(num)))   # int类型
str = '人生苦短，我学Python'
#print(int(str))    文字无法转换为整数
fo = 3.14
print(int(3.14))    # 3 浮点数转换为整数会抹零取整
#print(int('3.0'))   整数 转换 字符串中数字包含小数点将会报错

# float()
num = 3
print(float(num)) # 3.0 float类型


