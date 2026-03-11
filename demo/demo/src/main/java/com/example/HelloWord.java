package com.example;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloWord {
    @RequestMapping("/hello")
    public String sayHello() {
        System.out.println("Hello World");
        return "Hello World";
    }
}