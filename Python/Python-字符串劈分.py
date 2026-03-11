str1 = 'hello world Python'
print(str1.split())  # ['hello', 'world', 'Python']
print(str1.rsplit())    # ['hello', 'world', 'Python']

str2 = 'hello|world|Python'
print(str2.split(sep='|'))  # ['hello', 'world', 'Python']
print(str2.split(sep='|', maxsplit = 1))    # ['hello', 'world|Python']

print(str2.rsplit(sep='|')) # ['hello', 'world', 'Python']
print(str2.rsplit(sep='|', maxsplit=1)) # ['hello|world', 'Python']


