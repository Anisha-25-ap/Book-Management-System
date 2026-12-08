package org.ap.bookapplication.repo;

import org.ap.bookapplication.Entity.Book;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepo extends JpaRepository<Book, Integer> {

     public Book findBookByTitle(String title);
}
