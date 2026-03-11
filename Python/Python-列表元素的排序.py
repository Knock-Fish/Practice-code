# 列表元素的排序
# 调用sort()方法
lis1 = [1, 2, 3, 4, 5, 6, 7, 8, 9]
lis1.sort()  # 默认升序
lis1.sort(reverse=True)  # reverse=True 表示降序排序，reverse=False 表示升序序排序
print(lis1) # [9, 8, 7, 6, 5, 4, 3, 2, 1]

# 使用内置函数sorted()
lis2 = [10, 20, 30, 40, 50, 60, 70, 80]
# new_lis = sorted(lis2)    # 默认升序
new_lis = sorted(lis2, reverse=True)    # 降序排序
print(new_lis)  # [80, 70, 60, 50, 40, 30, 20, 10]
