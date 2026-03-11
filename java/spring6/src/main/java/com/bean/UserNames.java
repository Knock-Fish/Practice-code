package com.bean;
import java.util.Set;
public class UserNames {
    private Set<String> names;
    public void setNames(Set<String> names) {
        this.names = names;
    }
    @Override
    public String toString() {
        return "PeopleNames {names=" + names + "}";
    }
}
