package com.bean;

import java.util.Arrays;

public class Order1 {
    private Goods[] goods;
    public Order1(){}
    public Order1(Goods[] goods){
        this.goods = goods;
    }
    public void setGoods(Goods[] goods) {
        this.goods = goods;
    }
    @Override
    public String toString() {
        return "Order{ goods=" + Arrays.toString(goods) + '}';
    }
}
