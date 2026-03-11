package com.spring6.test;
//import com.bean.*;
import com.service.UserService;
import org.junit.Test;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class SpringTest {
    @Test
    public void testSpringCode(){
        ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("Bean.xml");
//        UserService userService = context.getBean("userServiceBean", UserService.class);
//        userService.save();
//        User user = context.getBean("userBean", User.class);
//        System.out.println(user);
//        Student student = context.getBean("studentBean", Student.class);
//        System.out.println(student);
//        Person person = context.getBean("person", Person.class);
//        System.out.println(person);
//        Order order =  context.getBean("order", Order.class);
//        System.out.println(order);
//        UserNames people = context.getBean("peopleNamesBean", UserNames.class);
//        System.out.println(people);
//        Persons persons = context.getBean("personsBean", Persons.class);
//        System.out.println(persons);
//        People people = context.getBean("peopleBean", People.class);
//        System.out.println(people);
//        InjectionTest injectionTest = context.getBean("injectionTestBean", InjectionTest.class);
//        System.out.println(injectionTest);
//       SpecialSymbol specialSymbol = context.getBean("specialSymbolBean", SpecialSymbol.class);
//       System.out.println(specialSymbol);
//        Customer customer = context.getBean("customerBean", Customer.class);
//        System.out.println(customer);
//        MyTime myTime1 = context.getBean("myTimeBean1", MyTime.class);
//        MyTime myTime2 = context.getBean("myTimeBean2", MyTime.class);
//        System.out.println(myTime1);
//        System.out.println(myTime2);
//        MyDataSource1 myDataSource1 = context.getBean("myDataSource1", MyDataSource1.class);
//        System.out.println(myDataSource1);
//
//        MyDataSource2 myDataSource2 = context.getBean("myDataSource2", MyDataSource2.class);
//        System.out.println(myDataSource2);
//        UserService userService = context.getBean("userServiceBean", UserService.class);
//        userService.save();

//        SpringBean springBean1 = context.getBean("springBean", SpringBean.class);
//        System.out.println(springBean1);
//
//        SpringBean springBean2 = context.getBean("springBean", SpringBean.class);
//        System.out.println(springBean2);

//        User userBean = context.getBean("userBean", User.class);
//        System.out.println(userBean);
//        SpringBean sb = context.getBean("springBean", SpringBean.class);
//        System.out.println(sb);
//        Order order = context.getBean("order", Order.class);
//        System.out.println(order);
        UserService userService = context.getBean("userService", UserService.class);
        userService.save();
    }
}
