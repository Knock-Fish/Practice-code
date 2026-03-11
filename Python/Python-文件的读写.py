# file = open('test.txt','w')     # 如没有找到“test.txt”文件，会新建“test.txt”文件

file = open('a.txt','r')
print(file.readlines())
print(type(file))
file.close()


'''# close() 关闭文件
# 新建一个文件，文件名：test.txt
file = open('text.txt','w')
file.close() # 关闭这个文件'''


'''# 写数据 write()
file = open('text.txt','w')    # 打开文件，w模式（写模式），文件不存在就新建
file.write("Hello world\nPython")   # 将字符串写入文件中
file.close()    # 关闭文件'''

'''# writelines()
file = open('text.txt','w')
file.writelines(['abc','123','Hello'])'''


'''# 读数据 read()方法，读取指定的字符，开始时定位在文件头部，每执行一次向后移动指定字符数
file = open('text.txt','r')
content = file.read(5)  # 一次读取5个字符
print(content)

print('-'*30)

content = file.read()
print(content)
file.close()'''

'''# 读数据 readlines()
file = open('text.txt','r')
content = file.readlines()  # 一次性读取全部文件转为列表，每行一个字符串
print(content)  # ['Hello world\n', 'Python']
file.close()'''


'''# 读数据 readline()
file = open('text.txt','r')
content = file.readline()
print(content)
file.close()'''

'''# seek()
file = open('text.txt','r')
file.seek(3)
print(file.read())  # loWorld,Python
print(file.tell())  # 17
file.close()'''



# file = open('text.txt','a')
# print(file.write('abc'))
# print(file.flush())
# print(file.write('123'))
# print(file.close())




