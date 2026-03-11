package com.mybatis.pojo;

public class Book {
    private int id;
    private String bookNum;
    private String title;
    private String author;
    private double price;
    private String publicationTime;
    @Override
    public String toString(){
        return "Book{" +
                "id=" + id +
                ", bookNum='" + bookNum + '\'' +
                ", title=" + title + '\'' +
                ", author='" + author + '\'' +
                ",price=" + price + '\'' +
                ",publication_time=" + publicationTime + '\'' +
                '}';
    }
    public Book(){};
    public Book(int id, String bookNum, String title, String author, double price, String publicationTime) {
        this.id = id;
        this.bookNum = bookNum;
        this.title = title;
        this.author = author;
        this.price = price;
        this.publicationTime = publicationTime;
    }
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getBookNum() {
        return bookNum;
    }

    public void setBookNum(String book_num) {
        this.bookNum = book_num;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getPublicationTime() {
        return publicationTime;
    }

    public void setPublicationTime(String publication_time) {
        this.publicationTime = publication_time;
    }
}
