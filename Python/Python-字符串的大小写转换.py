str = 'python'
# upper() 转成大写之后，会产生一个新的字符串对象
print(str.upper())  # PYTHON
print(id(str.upper()))
# lower() 转成小写之后，会产生一个新的字符串对象
print(str.lower())  # python
print(id(str.lower()))

str2 = 'Hello，woRld'
# swapcase()  所有大写转小写，小写转大写
print(str2.swapcase())  # hELLO，WOrLD
# title()   把每个单词的第一个字符转成大写，把每个单词其余的字符转成小写
print(str2.title()) # Hello，World
# capitalize()  把第一个字符转换为大写，把其余字符转换为小写
print(str2.capitalize())    # Hello，world
