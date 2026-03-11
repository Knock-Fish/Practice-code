# 浮点类型
num = 3.14
print(type(num))    # float类型


# 浮点数存储的不精确性
print(1.1 + 2.2)    # 3.3000000000000003
print(1.2 + 2.1)    # 3.3
# 解决方案  导入decimal
from decimal import Decimal
print(Decimal('1.1') + Decimal('2.2'))  # 3.3

