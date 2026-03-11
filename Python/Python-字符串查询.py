str = 'Hello,Hello'
print(str.index('lo'))  # 3
print(str.rindex('lo')) # 9
print(str.find('lo'))   # 3
print(str.rfind('lo'))  # 9

#print(str.index('k'))  #ValueError: substring not found
#print(str.rindex('k')) # ValueError: substring not found
print(str.find('k'))   # -1
print(str.rfind('k'))  # -1

