scores = {'张三' : 10, '李四' : 20, '王五' : 30}
print(scores['张三'])     # 10
print(scores.get('王五'))     # 30
print(scores.get('陈六'))     # None
print(scores.get('赵七',60))  # 60 是查找‘赵七’所对的value不存在时，提供的一个默认值