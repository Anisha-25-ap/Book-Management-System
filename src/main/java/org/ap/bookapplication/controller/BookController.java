package org.ap.bookapplication.controller;

import jakarta.persistence.Column;
import org.ap.bookapplication.Entity.Book;
import org.ap.bookapplication.services.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/book/v1")
public class BookController {

   private final BookService bookService;

   @Autowired
   public BookController(BookService bookService){
       this.bookService = bookService;
   }

    @Column(name = "title")
    @PostMapping("/addBook")
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        Book savedBook = bookService.addBook(book);
        return ResponseEntity.ok(savedBook);
    }

    @GetMapping("/getBook/{bookName}")
    public ResponseEntity<Book> getBookByName(@PathVariable("bookName") String name){
       Book bookByName = bookService.getBookByName(name);
       return ResponseEntity.ok(bookByName);
    }

    @PutMapping("/updateBook")
    public ResponseEntity<Book> updateBook(@RequestBody Book book) {
        Book updatedBook = bookService.updateBook(book);
        return ResponseEntity.ok(updatedBook);
    }

    @DeleteMapping("/deleteBook/{id}")
    public ResponseEntity<Book> deleteBook(@PathVariable("id") Integer id) {
        Book deletedBook = bookService.deleteBook(id);
        return ResponseEntity.ok(deletedBook);
    }

    @GetMapping("/getAllBooks")
    public ResponseEntity<List<Book>> getAllBooks() {
        List<Book> books = bookService.getAllBooks();
        return ResponseEntity.ok(books);
    }

    @GetMapping("/page")
    public ResponseEntity<Page<Book>> getAllBooks(
            @RequestParam(defaultValue = "0")int page,
            @RequestParam(defaultValue = "3")int size){
                return ResponseEntity.ok(bookService.getBooks(page,size));

    }


}
