package com.bean;

public class InjectionTest {
    private String value1;
    private String value2;
    private String null1;
    private String null2;

    public void setValue1(String value1) {
        this.value1 = value1;
    }

    public void setValue2(String value2) {
        this.value2 = value2;
    }

    public void setNull1(String null1) {
        this.null1 = null1;
    }

    public void setNull2(String null2) {
        this.null2 = null2;
    }

    @Override
    public String toString() {
        return "InjectionTest {" +
                "value1=" + value1 +
                ", value2=" + value2 +
                ", null1=" + null1 +
                ", null2=" + null2 +
                "}";
    }
}
