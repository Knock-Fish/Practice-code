# 删除集合元素
s = {1, 2, 3, 4, 5}

# remove()  一次删除一个指定元素，如果指定的元素不存在抛出KeyError
s.remove(2)
print(s)    # {1, 3, 4, 5}

# discard()  一次删除一个指定元素，如果指定的元素不存在不抛出异常
s.discard(5)    # {1, 3, 4}
print(s)

# pop()     一次只删除一个任意元素（从左到右）
s.pop()     # {3，4}
s.pop()     # {4}
print(s)

# clear()   清空集合
s.clear()
print(s)    # set()

