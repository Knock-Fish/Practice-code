
# 在终端窗口输入[ pip install 模块名 ]下载
import schedule
import time

def say():
    print('Hello!')

schedule.every(3).seconds.do(say)
while n < 3:
    schedule.run_pending()
    time.sleep(1)








