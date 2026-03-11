import os

print(os.getcwd())      # 返回当前的目录
print(os.listdir('../../../Python'))     # 返回指定路径下的文件和目录信息

# 文件重命名 os.rename(目标文件名,新文件名)
#os.rename('text.txt','abc.txt')
#os.rename('我是文件夹','abc')


# 创建目录
#os.mkdir('我是文件夹')    # 在 当前 目录创建
#os.mkdir('../我是文件夹')   # 在 指定 目录创建

# 创建多级目录
#os.makedirs('A/B/C')    # 在 当前 目录创建多级目录
#os.makedirs('../A/B/C')    # 在 指定 目录创建多级目录

# 删除目录
#os.rmdir('我是文件夹')   # 在 当前 目录删除
#os.rmdir('../我是文件夹')   # 在 指定 目录删除

# 删除多级目录
#os.removedirs('A/B/C')  # 在 当前 目录删除多级目录
#os.removedirs('../A/B/C')  # 在 指定 目录删除多级目录

# 将path设置为当前目录
print(os.chdir('E:\\学习文档\\Python'))
print(os.getcwd())  # 设置完获取     # E:\学习文档\Python





