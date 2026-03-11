# 字典生成式
a = ['张三', '李四', '王五']
b = [20, 30, 40]
# c = {a.upper() : b for a, b in zip(a, b)}   # upper()将所有字母大写
c = {a : b for a, b in zip(a, b)}
print(c)    # {'张三': 20, '李四': 30, '王五': 40}

