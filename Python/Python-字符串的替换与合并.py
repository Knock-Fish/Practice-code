
# replace() 替换字符
str1 = 'hello,Python'
print(str1.replace('Python', 'Java'))    # hello,Java

str2 = 'hello,Python,Python,Python'
# 指定 2 为替换的次数，不指定默认为全部
print(str2.replace('Python','Java',2))  # hello,Java,Java,Python


# join()
lst = ['hello','Java','Python']
print('|'.join(lst))    # hello|Java|Python
print(''.join(lst))    # helloJavaPython

t = ('Python','Hello','abc')
print('*'.join(t))  # Python*Hello*abc
print(' '.join(t))  # Python Hello abc

