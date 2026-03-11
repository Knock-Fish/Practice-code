# Python的异常处理机制
# try...except...else
'''try:
    n1 = int(input('请输入一个整数：'))
    n2 = int(input('请输入另一个整数：'))
    num = n1 + n2
except BaseException as e:
    print('出错！')
    print(e)
else:
    print('结果为：',num)'''

# try...except...else...finally
'''try:
    n1 = int(input('请输入一个整数：'))
    n2 = int(input('请输入另一个整数：'))
    num = n1 + n2
except BaseException as e:
    print('出错！')
    print(e)
else:
    print('结果为：',num)
finally:
    print('无论是否产生异常，总会被执行的代码')
print('程序结束')'''

# traceback模块   打印异常信息
import traceback
try:
    print('1.---------')
    num = 10 / 0
except:
    traceback.print_exc()

