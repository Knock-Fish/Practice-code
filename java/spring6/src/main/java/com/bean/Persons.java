package com.bean;
import java.util.Map;
public class Persons {
    private Map<Integer,User> users;
    public void setUsers(Map<Integer, User> users) {
        this.users = users;
    }
    @Override
    public String toString() {
        return "Person {users=" + users + "}";
    }
}
