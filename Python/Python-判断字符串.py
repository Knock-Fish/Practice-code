str = 'hello,python'
# isidentifier() 判断是否合法标识符
print(str.isidentifier())   # False
print('hello'.isidentifier())   # True
print('张三_123'.isidentifier())   # True

# isspace() 判断字符是否全部由空白字符组成（回车、换行，水平制表符）
print('\t'.isspace())   # True

# isalpha() 判断字符是否由字母组成
print('Python'.isalpha())   # True
print('123'.isalpha())   # False

# isdecimal() 判断字符是否全部由十进制数字组成
print('0x123'.isdecimal())  # False
print('123'.isdecimal())  # True

# isnumeric() 判断字符是否全部由数字组成
print('300'.isnumeric())    # True
print('100a'.isnumeric())    # False

# isalnum() 判断字符是否全部由字母和数字（或全字母或全数字）组成
print('abc123'.isalnum())   # True
print('abc'.isalnum())   # True
print('123'.isalnum())   # True
print('100！'.isalnum())   # False
