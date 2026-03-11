package com.bean;

public class Goods {
    private String name;
    private Goods(){};
    public Goods(String name){
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
    @Override
    public String toString() {
        return "Goods {name=" + name + "}";
    }
}
