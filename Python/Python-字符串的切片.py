# 字符串的切片
str = 'hello,world'
s1 = str[:5]    # 不指定起始位置，默认从0开始
s2 = str[6:]    # 不指定结束位置，默认切片到最后一个字符
s3 = '!'
new_str = s1 + s3 + s2
print(s1)   # hello
print(s2)   # world
print(new_str)  # hello!world

print(str[1:5:1])   # ello
print(str[::2]) # hlowrd
print(str[::-1]) # dlrow,olleh
print(str[-6::1]) # ,world





