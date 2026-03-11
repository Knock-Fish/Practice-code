# 使用import方式导入时，只能跟包名或模块名
#import pageage.module_B as B
#print(B.add(10,20))    # 30

from pageage.module_A import n1,n2
from pageage import module_B as B
if __name__ == '__main__':
    print(B.add(n1,n2))



