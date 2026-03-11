package com.mybatis;
import com.mybatis.mapper.BookMapper;
import com.mybatis.utils.SqlSessionUtil;
import com.mybatis.pojo.Book;
import org.apache.ibatis.session.SqlSession;
import org.junit.jupiter.api.Test;

import java.util.*;


public class BookMapperTest {
//    @Test
//    public void testInsertBook(){
//        // 准备数据
//        Map<String,Object> map = new HashMap<>();
//        map.put("id", "2");
//        map.put("title", "JavaScript");
//        map.put("price", "58.8");
//        map.put("publication_time", "2012-8-10");
//        // 获取SqlSession对象
//        SqlSession sqlSession = SqlSessionUtil.openSession();
//        // 执行SQL语句
//        int count = sqlSession.insert("insertBook",map);
//        System.out.println("插入了几条记录：" + count);
//    }
//    @Test
//        public void testInsertBookPOJO(){
//        // 准备数据
//        Book book = new Book();
//        book.setId(3);
//        book.setTitle("python");
//        book.setPrice(68.8);
//        book.setPublication_time("2022-5-4");
//
//        // 获取SqlSession对象
//        SqlSession sqlSession = SqlSessionUtil.openSession();
//        // 执行SQL语句
//        int count = sqlSession.insert("insertBook",book);
//        System.out.println("插入了几条记录：" + count);
//    }
//    @Test
//    public void testDeleteById() {
//        // 获取SqlSession对象
//        SqlSession sqlSession = SqlSessionUtil.openSession();
//        // 执行SQL语句
//        int count = sqlSession.delete("deleteById", 3);
//        System.out.println("删除了几条记录：" + count);
//    }
//    @Test
//    public void testUpdateByPOJO() {
//        Book book = new Book();
//        book.setId(1);
//        book.setTitle("C");
//        book.setPrice(88.8);
//        book.setPublication_time("2023-4-1");
//        // 获取SqlSession对象
//        SqlSession sqlSession = SqlSessionUtil.openSession();
//        // 执行SQL语句
//        int count = sqlSession.update("updateByPOJO", book);
//        System.out.println("更新了几条记录：" + count);
//    }
//    @Test
//    public void testSelectCarAll(){
//        // 获取SqlSession对象
//        SqlSession sqlSession = SqlSessionUtil.openSession();
//        // 执行SQL语句
//        List<Object> books = sqlSession.selectList("book2.selectBookAll");
//        books.forEach(System.out::println);
//    }

//    BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
//    @Test
//    public void testSelectByTitle(){
//        List<Book> books = mapper.selectByTitle("JavaScript");
//        books.forEach(System.out::println);
//    }
//    @Test
//    public void testSelectById(){
//        Book book = mapper.selectById(1);
//        System.out.println(book);
//    }
//    @Test
//    public void testSelectByPrice(){
//        List<Book> books = mapper.selectByPrice(88.8);
//        books.forEach(System.out::println);
//    }
//    @Test
//    public void testSelectByPublicationTime(){
//        List<Book> books = mapper.selectByPublicationTime("2012-8-10");
//        books.forEach(System.out::println);
//    }
//BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
//    @Test
//    public void selectByParamMap(){
//        List<Book> books = mapper.selectByTitleAndPrice("C", 88.8);
//        books.forEach(System.out::println);
//    }
//}
//    @Test
//public void testSelectByMultiCondition(){
//        BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
//        List<Book> books = mapper.selectByMultiCondition("", 88.8);
////        List<Book> books = mapper.selectByMultiCondition("C", 88.8);
//        System.out.println(books);
//    }
//    @Test
//    public void testSelectByMultiConditionWithWhere(){
//        BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
//        List<Book> books = mapper.selectByMultiConditionWithTrim("C", "张三",88.8);
//        System.out.println(books);
//    }
//    @Test
//    public void testUpdateWithSet(){
//        BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
//        Book book = new Book(1, "1001", "C++", "李四",98.8,"2024-5-09");
//        int count = mapper.updateWithSet(book);
//        System.out.println(count);
//        SqlSessionUtil.openSession().commit();
//    }
//@Test
//public void testInsertBook(){
//    // 准备数据
//    Map<String,Object> map = new HashMap<>();
//    map.put("id", null);
//    map.put("book_num", "3004");
//    map.put("title", "JavaScript");
//    map.put("author", "王五");
//    map.put("price", "58.8");
//    map.put("publication_time", "2012-8-10");
//    // 获取封装好的SqlSession对象
//    SqlSession sqlSession = SqlSessionUtil.openSession();
//    // 执行SQL语句
//    int count = sqlSession.insert("insertBook",map);
//    System.out.println("插入了几条记录：" + count);
//}
//@Test
//public void testInsertBookPOJO(){
//    // 准备数据
//    Book book = new Book();
//    book.setId(3);
//    book.setBookNum("5006");
//    book.setTitle("Java");
//    book.setAuthor("张三");
//    book.setPrice(78.8);
//    book.setPublicationTime("2023-9-12");
//
//    // 获取SqlSession对象
//    SqlSession sqlSession = SqlSessionUtil.openSession();
//    // 执行SQL语句
//    int count = sqlSession.insert("insertBook",book);
//    System.out.println("插入了几条记录：" + count);
//}
//    @Test
//    public void testSelectWithChoose() {
//        BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
////        List<Book> book = mapper.selectWithChoose("1001", "C",98.8);
////        List<Book> book = mapper.selectWithChoose("", "Java",98.8);
//        List<Book> book = mapper.selectWithChoose("", null,98.8);
//        System.out.println(book);
//    }
//    @Test
//    public void testDeleteBatchByForeach(){
//        BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
//        int count = mapper.deleteBatchByForeach(new int[]{1, 2});
//        System.out.println("删除了几条记录：" + count);
//        SqlSessionUtil.openSession().commit();
//    }
    @Test
    public void testInsertBatchByForeach(){
        BookMapper mapper = SqlSessionUtil.openSession().getMapper(BookMapper.class);
        Book book1 = new Book(1, "9001", "C", "李四", 99.9, "2024-10-9");
        Book book2 = new Book(2, "9001", "C", "李四", 99.9, "2024-10-9");
        Book book3 = new Book(3, "9001", "C", "李四", 99.9, "2024-10-9");
        List<Book> books = Arrays.asList(book1, book2, book3);
        int count = mapper.insertBatchByForeach(books);
        System.out.println("插入了几条记录" + count);
        SqlSessionUtil.openSession().commit();
    }
}
