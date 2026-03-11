package com.bean;

public class Customer {
    private String name;
    private int age;
    private Order1 order;

    public void setOrder(Order1 order) {
        this.order = order;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setAge(int age) {
        this.age = age;
    }
    @Override
    public String toString() {
        return "Customer {name=" + name + ", age=" + age +  ", order=" + order + "}";
    }
}
