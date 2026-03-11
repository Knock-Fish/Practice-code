

str = '我叫张三'
print(str.encode(encoding='GBK'))   # b'\xce\xd2\xbd\xd0\xd5\xc5\xc8\xfd'
print(str.encode(encoding='UTF-8'))   # b'\xe6\x88\x91\xe5\x8f\xab\xe5\xbc\xa0\xe4\xb8\x89'

s1 = str.encode(encoding='GBK')
s2 = str.encode(encoding='UTF-8')

print(s1.decode(encoding='GBK'))    # 我叫张三
print(s2.decode(encoding='UTF-8'))  # 我叫张三

