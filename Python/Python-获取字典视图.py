# 获取字典视图
scores = {'张三' : 10, '李四' : 20, '王五' : 30}
# 获取所有key   keys()
print(scores.keys())    # dict_keys(['张三', '李四', '王五'])
print(list(scores.keys()))    # ['张三', '李四', '王五']  将所有的key组成的视图转成列表
print(type(scores.keys()))    # <class 'dict_keys'>

# 获取所有的value    values()
print(scores.values())    # dict_values([10, 20, 30])
print(list(scores.values()))    # [10, 20, 30] 将所有的value组成的视图转成列表
print(type(scores.values()))    # <class 'dict_values'>

# 获取所有的key，value对    items()
print(scores.items())    # dict_items([('张三', 10), ('李四', 20), ('王五', 30)])
print(list(scores.items()))    # [('张三', 10), ('李四', 20), ('王五', 30)] 转换之后的列表元素是由元组组成
print(type(scores.items()))    # <class 'dict_items'>


