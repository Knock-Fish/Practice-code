package com.bean;

public class SpecialSymbol {
    private String result1;
    private String result2;

    public void setResult1(String result1) {
        this.result1 = result1;
    }
    public void setResult2(String result2) {
        this.result2 = result2;
    }
    @Override
    public String toString() {
        return "SpecialSymbol { result1=" + result1 + ", result2=" + result2 + "}";
    }
}
