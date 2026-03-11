/*public class Demo {
    public static void main(String[] args) {
        System.out.println("Hello");
        char gender = 'man';
        System.out.println(gender);
    }
}*/

//�������͵�ʹ��
/*
public class Demo {
    public static void main(String[] args) {
        byte num = 12;
        int sum = 100;
        long lNum = 123123123L;
    }
}*/


// �������͵�ʹ��
/*class roundArea{
    public static void main(String[] args) {
        double PI = 3.14;
        double r1 = 1.2;
        double r2 = 2.5;
        int r3 = 6;

        double area1 = PI * r1 * r1;
        double area2 = PI * r2 * r2;
        double area3 = PI * r3 * r3;

        System.out.println(area1);
        System.out.println(area2);
        System.out.println(area3);
    }
}*/

// �ַ����͵�ʹ��
/*class str{
    public static void main(String[] args) {
        // ��ʾ��ʽ1��ʹ��һ��''��ʾ���ڲ�������һ���ַ�
        char c1 = 'a';
        char c2 = '��';
        char c3 = '1';
        char c4 = '%';

        // ��ʾ��ʽ2��ֱ��ʹ��Unicodeֵ����ʾ�ַ��ͳ���
        char c5 = '\u0036';
        System.out.println(c5);

        // ��ʾ��ʽ3��ʹ��ת���ַ�
        char c6 = '\n';
        char c7 = '\t';
        System.out.println("hello" + c7 + "world");

        // ��ʾ��ʽ4��ʹ�þ����ַ���Ӧ����ֵ������ASCII�룩
        char c8 = 97;
        System.out.println(c8); // a

        char c9 = '1';
        char c10 = 1;
        System.out.println(c9);
        System.out.println(c10);

    }
}*/

// �������ͣ�boolean
/*
class bo{
    public static void main(String[] args) {
        boolean bo1 = true;
        boolean bo2 = false;
        boolean isMarried = bo1;
        if(isMarried){
            System.out.println("��true");
        }else{
            System.out.println("��false");
        }
    }
    // �������ڴ��з���Ļ���ʹ�õ���4���ֽ�
}
*/


// �����������ͺ��Զ���������
/*
class text{
    // ����Ĭ��Ϊint��������Ĭ��Ϊdouble
    public static void main(String[] args) {
//        ���򣺵�������С�ı�����������ı���������ʱ������Զ�ת��Ϊ���������������
//            byte��short��char --> int --> long --> float --> double
//            �ر�ģ�byte��short��char���͵ı���֮�������㣬���Ϊint����
//        ˵������ʱ������С��󣬲���ָռ�õ��ڴ�ռ�Ĵ�С������ָ��ʾ���ݵķ�Χ�Ĵ�С
//        ��long(8�ֽ�)��float(4�ֽ�)


        int i1 = 10;
        int i2 = i1;

        long l1 = i1;
        float f1 = l1;

        byte b1 = 12;

        System.out.println(b1 + i1);

        byte n1 = 12;
        short n2 = 11;
        System.out.println(n1 + n2);

        long l2 = 123L;
        long l3 = 123;  // �Զ�����������int --> long��

        // long l4 = 123123123123;  // ��ֵ���Ϊint���ͣ���Ϊ������int��Χ�����б���
        long l5 = 123123123123L; // ��ʱ��ֵ��ʹ��8���ֽڴ洢��long���͵�ֵ


        float f2 = 12.3F;
        // float f3 = 12.3; // �������Զ����������Ĺ���double --> float�������Ա���

        // ���ͳ������涨��int����
        byte b5 = 10;
        int ii1 = b5 + 1;

        // �涨2�������ͳ������涨��double����
        double dd1 = b5 + 12.3;
    }
}
*/


// ǿ������ת��(�Զ�����������������)
/*
class text{
    public static void main(String[] args) {

//        ����
//        1�������Ҫ��������ı���������ת��Ϊ����С�ı��������ͣ���Ҫʹ��ǿ������ת��
//        2��ǿ������ת����Ҫʹ��ǿת����()����()��ָ��Ҫת��Ϊ����������
//        3��ǿ������ת�������У����ܵ��¾�����ʧ
        double d1 = 12; // �Զ���������
        int i1 = (int)d1;
        System.out.println(i1);

        long l1 = 123;
        short s1 = (short)l1;
        System.out.println(s1);

        // ������ʧ
        double d2 = 15.9;
        int i4 = (int)d2;
        System.out.println(i4);

        int i5 = 128;
        byte b1 = (byte)i5;
        System.out.println(b1); // -128

    }
}*/

// ��������������String������
// 1��String�࣬����������������
// 2��String���͵ı���������ʹ��һ��""�ķ�ʽ���и�ֵ
// 3��Strinh�������ַ����ڲ������԰���0����1�������ַ�
// 4��String������������Ͱ���boolean���ڱ�����ֻ�����������㣬ʹ�á�+����ʾ
// 5������Ľ����String����
/*
class StringTest {
    public static void main(String[] args) {
        String str1 = "Hello World";
        System.out.println(str1);

        String str2 = "";

        int num1 = 10;
        boolean b1 = true;
        String str4 = "hello";
        System.out.println(str4 + b1);  // hellotrue

        String str5 = str4 + b1 + num1;
        System.out.println(str5);   // hellotrue10

        // String str6 = b1 + num1 + str4;     // ����(b1��num1���ܽ���+����)

        // ��ν�String���͵ı���ת��Ϊ������������
        String str7 = "abc";    // ���ܿ���ת��Ϊ�����������͵�

        int num2 = 10;
        String str8 = num2 + "";    // "10"
        // ���벻ͨ��
        // int num3 = (int)str9;

        // ʹ��Integer��
        int num3 = Integer.parseInt(str8);
        System.out.println(num3 + 1);
    }
}*/


// ������Ľ���
/*
class BinaryTest{
    public static void main(String[] args) {
        // ʮ����
        int num1 = 103;
        // ������
        int num2 = 0b10;
        // �˽���
        int num3 = 020;
        // ʮ������
        int num4 = 0x30a;

        System.out.println(num1);   // 103
        System.out.println(num2);   // 2
        System.out.println(num3);   // 16
        System.out.println(num4);   // 778
    }
}*/

// ���������
/*
class AriTest{
    public static void main(String[] args) {
        // ȡģ�Ժ󣬽���뱻ģ���ķ�����ͬ
        int i1 = -12;
        int j1 = 5;
        System.out.println(i1 % j1);    // -2

        int i2 = 12;
        int j2 = -5;
        System.out.println(i2 % j2);    // 2

        int i3 = -12;
        int j3 = -5;
        System.out.println(i3 % j3);     // -2

        // (ǰ)++������������ֵ
        // (��)++���ȸ�ֵ��������
        // ++ �� -- ����ı��������������

        int a1 = 10;
        int b1 = ++a1;
        System.out.println(a1);     // 11
        System.out.println(b1);     // 11
        System.out.println(a1+b1);  // 22

        int a2 = 10;
        int b2 = a1++;
        System.out.println(a2);     // 10
        System.out.println(b2);     // 11
        System.out.println(a2+b2);  // 21
    }
}*/

// ��ϰ
/*class AriExer{
    public static void main(String[] args) {
        int hours = 89;
        int day = hours / 24;
        int hour = hours % 24;
        System.out.println(day + "��" + hour + "Сʱ");

        byte b = 127;
        b++;
        System.out.println("b = " + b);     // -128

        int m = 2;
        m = m++;
        System.out.println(m);  // 2
    }
}*/

// ��ֵ�����
/*
class  SetValueTest{
    public static void main(String[] args) {
        // ˵��
        // ����=�������������Ͳ�һ��ʱ������ʹ���Զ�����ת����ʹ��ǿ������ת��ԭ����д���
        // ֧��������ֵ
        // +=��-=��*=��/=��%= ����������ı�����������������
        int i = 5;
        long l = 10;    // �Զ���������
        byte b = (byte)i;   // ǿ������ת��

        // ������ֵ
        // int a1,b1;
        int a1;
        int b1;
        a1 = b1 = 10;

        int a2 = 10, b2 = 15;

        // += ��ʹ��
        int m = 10;
        m += 5; // 15

        byte by1 = 10;
        by1 += 5;   // 15       // by1 = by1 + 5 ��������뱨��Ӧд�ɣ�by1 = (byte)(by1 + 5)
        System.out.println(by1);

    }
}
*/
// �Ƚ������
/*
class compareTest{
    public static void main(String[] args) {
        int m1 = 10;
        int m2 = 20;
        boolean compare = m1 > m2;  // false
        System.out.println(compare);
    }
}*/

// �߼������
/*class LogicTest{
    public static void main(String[] args) {
        // ���֣�& �� &&
        // ��ͬ�㣺�������ű����Ƕ��ǡ��ҡ��Ĺ�ϵ��ֻ�е������������ߵ�����ֵ��Ϊtrueʱ�������Ϊtrue
        // ִ�й��̣�
        //      1��������������true����&��&&����ִ�з����ұߵĲ���
        //      2��������������false���� & �����ִ�з����ұߵĲ�����&&����ִ�з����ұߵĲ���
        // �����У��Ƽ�ʹ��&&

        // ���֣�| �� ||
        // ��ͬ�㣺�������ű����Ƕ��ǡ��򡱵Ĺ�ϵ��ֻҪ�������߶�����true�������Ϊtrue
        // ִ�й��̣�
        //      1��������������false����|��||����ִ�з����ұߵĲ���
        //      2��������������true���� | �����ִ�з����ұߵĲ�����||����ִ�з����ұߵĲ���
        // �����У��Ƽ�ʹ��||
    }
}*/

// ��ϰ
/*class LogicExer{
    public static void main(String[] args) {
        int a = 20,b = 20;
        boolean bo1 = (++a % 3 == 0) && (a++ % 7 == 0);
        boolean bo2 = (b++ % 3 == 0) && (++b % 7 == 0);
        System.out.println(bo1 + ",a=" + a);
        System.out.println(bo2 + ",b=" + b);
    }
}*/

// λ�����
// <<  >>  >>> & | ^ ~
// ˵��
// <<  >>  >>>  &  |  ^  ~ �������ֵ���͵ı��������������㣬������Ҳ����ֵ

// << ����һ����Χ�ڣ�ÿ�����ƶ�һλ���������ԭ�еĻ����� * 2�����������������������ã�
// >> ����һ����Χ�ڣ�ÿ�����ƶ�һλ���������ԭ�еĻ����� / 2�����������������������ã�


// ��������������ֵ
/*
class BitExer{
    public static void main(String[] args) {
        int m = 10;
        int n = 20;

        // ��ʽ1������һ����ʱ����
        // int temp = m;
        // m = n;
        // n = temp;

        // ��ʽ2(�������ڷ���ֵ���͡����ܳ���int�ķ�Χ)
//        m = m + n;  // 30 = 10 + 20
//        n = m - n;  // 10 = 30 - 20
//        m = m - n;  // 20 = 30 - 10

        // ��ʽ3
        m = m ^ n;
        n = m ^ n;
        m = m ^ n;
    }
}*/


// switch˵��
// 1��switch�еı��ʽֻ�����ض����������͡����£�byte \ short \ char \ int \ ö�� \ String
// 2��case ���Ǹ��ĳ�����ʹ�ñ��ʽ����Щ��������ȵ��жϣ����ܽ��з�Χ���ж�
// 3�������У�ʹ����switch-caseʱ��ͨ��caseƥ������������
// 4��break������ʹ����switch-case�У�һ��ִ��break�ؼ��֣���������ǰ��switch-case�ṹ
// 5��defauft��������if-else�е�else�ṹ

/*
import java.util.Scanner;
// scanner
class scannerTest{
    public static void main(String[] args){
        Scanner scanner = new Scanner(System.in);
        String name = scanner.next();
        int age = scanner.nextInt();
        System.out.println(name + "\n" + age);
    }
}
*/

/*
class Arr {
    public static void main(String[] args){
        int[][] yangHui = new int[10][];
        for(int i = 0; i < yangHui.length; i++){
            yangHui[i] = new int[i + 1];
            yangHui[i][0] = yangHui[i][i] = 1;
            for(int j = 1; j < yangHui[i].length - 1; j++){
                yangHui[i][j] = yangHui[i - 1][j - 1] + yangHui[i - 1][j];
            }
        }
        for(int i = 0; i < yangHui.length; i++){
            for(int j = 0; j < yangHui[i].length; j++){
                System.out.print(yangHui[i][j] + "\t");
            }
            System.out.println();
        }
    }
}
 */

/*
import java.util.Arrays;

class arrSort{
    public static void main(String[] args){
        int[] arr = {9,8,7,6,5,4,3,2,1};
        Arrays.sort(arr);
        for(int i = 0; i < arr.length; i++){
            System.out.println(arr[i]);
        }
    }
}
*/

//class Person{
//    String name;
//    int age;
//    String gener;
//    Date time;
//}
class Act{
    public static void main(String[] args) {
        /* | */
//        int x1 = 1, y1 = 1;
//        System.out.println(++x1 == 2 | ++y1 == 2);  // 左边为 true， 右边继续执行
//        System.out.println(x1);  // 2
//        System.out.println(y1);  // 2
//
//        /* || */
//        int x2 = 1, y2 = 1;
//        System.out.println(++x2 == 2 || ++y2 == 2);
//        System.out.println(x2);  // 2
//        System.out.println(y2);  // 1
//        int a1 = 1, b1 = 1;
//        System.out.println(a1 == 2 && ++b1 == 2);
//        System.out.println(a1);
//        System.out.println(b1);
//        int a2 = 1, b2 = 1;
//        System.out.println(a2 == 2 & ++b2 == 2);
//        System.out.println(a2);
//        System.out.println(b2);
//        System.out.println(!true);
//        int n = 5;
//        int m = 10;
//        m = m ^ n;
//        n = m ^ n;
//        m = m ^ n;
//        System.out.println("m:"+m+",n"+n);
        int sum = 0;
        label1:
        for(int i = 0; i < 5; i++){
            label2:
            for(int j = 0; j < 5; j++){
                label3:{
                sum++;
                    if (j == 2) {
                        System.out.println("j=" + j);
                        continue label1;
                    }
                }
            }
        }
        System.out.println("内层循环了："+sum+"次");
//        for(int n = 0; n < 10; n++){
//            if (n == 6){
//                System.out.println(n);
//                break;
//            }
//        }




        }

    }
