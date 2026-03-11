#  增加列表元素
lis1 = ['Hello', 'abc', 123, 'world']
lis1.append('555')   # 在列表的末尾添加一个元素
print(lis1)  # ['Hello', 'abc', 123, 'world', '555']

lis2 = ['A', 'B']
#lis1.append(lis2)  使用append()会将lis2作为一个元素添加到列表末尾
#print(lis1) # ['Hello', 'abc', 123, 'world', '555', ['A', 'B']]

lis1.extend(lis2) # 在列表的至少添加一个元素
print(lis1) #['Hello', 'abc', 123, 'world', '555', 'A', 'B']


# 在任意的位置添加元素
a = [10, 20, 30, 40, 50, 60, 70]
a.insert(1, 90) # 在索引为 1 的位置添加元素
print(a)    # [10, 90, 20, 30, 40, 50, 60, 70]

# 在任意位置上添加N多个元素
str1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
str2 = [1, 2, 3, 4, 5, 6, 7, 8, 9]
str1[2:] = str2     # 将索引为2（不包括2）之后的元素切掉，没切掉的元素添加到str2
print(str1) # ['A', 'B', 1, 2, 3, 4, 5, 6, 7, 8, 9]
