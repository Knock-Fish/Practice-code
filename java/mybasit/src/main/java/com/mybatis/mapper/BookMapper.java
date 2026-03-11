package com.mybatis.mapper;
import com.mybatis.pojo.Book;
import org.apache.ibatis.annotations.Param;
import java.util.List;

public interface BookMapper {
//    // 根据title查询
//    List<Book> selectByTitle(String title);
//    // 根据id查询
//    Book selectById(int id);
//    // 根据 price 查询
//    List<Book> selectByPrice(double price);
//    // 根据 publication_time 查询
//    List<Book> selectByPublicationTime(String publication_time);
    // 根据 title 和 price 查询
//    List<Book> selectByParamMap(Map<String, Object> paramMap);
    // 通过 title 和 price 查询
//    List<Book> selectByTitleAndPrice(@Param(value = "title") String title, @Param("price") double price);
    // 根据多条件查询
//    List<Book> selectByMultiCondition(@Param("title") String title, @Param("price") double price);
//    List<Book> selectByMultiConditionWithWhere(@Param("title") String title, @Param("price") double price);
//List<Book> selectByMultiConditionWithTrim(@Param("title") String title, @Param("author") String author, @Param("price") double price);
//    int updateWithSet(Book book);
    // 使用choose when otherwise标签查询
//    List<Book> selectWithChoose(@Param("bookNum") String bookNum, @Param("title") String title, @Param("price") double price);
//    int deleteBatchByForeach(@Param("ids") int[] ids);
    // 批量添加，使用foreach标签
int insertBatchByForeach(@Param("books") List<Book> books);
}
