#include<stdio.h>
#include<math.h>
int main()
{
	double n, num[3];
	volatile int t[3], p[3];
	scanf_s("%lf", &n);
	scanf_s("%lf %d", num, p);
	scanf_s("%lf %d", num + 1, p + 1);
	scanf_s("%lf %d", num + 2, p + 2);
	int i;
	for (i = 0; i < 3; i++)
	{
		t[i] = (int)ceil(n / num[i]) * p[i];
	}
	int min = t[0];
	printf("%d %d %d\n", t[0], t[1], t[2]);
	i = 0;
	for (; i <= 2; i++)
	{
		if (t[i] < min)
			min = t[i];
	}
	printf("%d", min);
	return 0;

}