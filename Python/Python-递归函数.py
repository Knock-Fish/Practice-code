def f(n):
    if n == 1:
        return 1
    else:
        num = n*f(n-1)
        return num
print(f(6))

