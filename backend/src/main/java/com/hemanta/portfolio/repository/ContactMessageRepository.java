package com.hemanta.portfolio.repository;
import com.hemanta.portfolio.entity.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ContactMessageRepository extends JpaRepository<ContactMessage,Long> {}
