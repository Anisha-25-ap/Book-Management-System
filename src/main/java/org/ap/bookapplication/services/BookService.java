package org.ap.bookapplication.services;

import org.ap.bookapplication.Entity.Book;
import org.ap.bookapplication.repo.BookRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;


@Service
public class BookService {
    @Autowired
    BookRepo bookRepo;
    public Book addBook(Book book){
       return bookRepo.save(book);
    }

    public Book getBookByName(String name) {
        return bookRepo.findBookByTitle(name);

    }

    public Book updateBook(Book book) {
        return bookRepo.save(book);
    }

    public Book deleteBook(Integer id) {
        bookRepo.deleteById(id);
        return null;
    }

    public List<Book> getAllBooks() {
        return bookRepo.findAll();
    }

    public Page<Book> getBooks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return bookRepo.findAll(pageable);
    }

}
