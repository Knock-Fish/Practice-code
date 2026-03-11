(function (){
    class Person{
        // TS可以在属性前添加属性的修饰符
        // pubilc   修饰的属性可以在任意位置访问（修改）默认值
        // private 私有属性，私有属性只能在类内部进行访问（修改）
        //      --通过在类中添加方法使得私有属性可以被外部访问
        // protected 受保护的属性，只能在当前类和当前类的子类中访问（修改）
        private _name: string;
        private _age: number;
        constructor(name: string, age: number){
            this._name = name;
            this._age = age;
        }
        // getter 方法用来读取属性
        // setter方法用来设置属性
        //      -- 它们被称为属性的存取器

        // TS中设置getter方法的方式
        get name(){
            return this._name;
        }

        set name(value){
            this._name = value
        }

        get age(){
            return this._age;
        }

        set age(value){
            if(value >= 0){
                this._age = value
            }
        }
    }
    const per = new Person('张三',18);
    // 现在属性是在对象中设置的，属性可以任意的被修改
    //      -- 属性可以任意被修改将导致对象中的数据变得非常不安全

    per.name = '李四';
    per.age = 20;



    class A{
        protected num:number;
        constructor(num:number){
            this.num = num;
        }
    }

    class B extends A{
        test(){
            console.log(this.num);
        }
    }
    const b = new B(123);
    // b.num = 33   // 报错


    // 可以直接将属性定义在构造函数中
    class C{
        constructor(public name: string,public age: number){

        }
    }
    const c = new C('xxx',100)
    console.log(c)

})