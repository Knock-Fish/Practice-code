package com.bean;

import java.util.Properties;

public class People {
    private Properties properties;
    public void setProperties(Properties properties) {
        this.properties = properties;
    }

    @Override
    public String toString() {
        return "People {properties=" + properties + "}";
    }
}
