package com.bean;

public class Student {
    private String name;
    private Clazz clazz;
    public Student() {}

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Clazz getClazz() {
        return clazz;
    }

    public void setClazz(Clazz clazz) {
        this.clazz = clazz;
    }

    public Student(String name, Clazz clazz) {
        this.name = name;
        this.clazz = clazz;
    }
    @Override
    public String toString() {
        return "Studetn {name=" + name + ", clazz=" + clazz + "}";
    }
}
