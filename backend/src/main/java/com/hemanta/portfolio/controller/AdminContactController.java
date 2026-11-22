package com.hemanta.portfolio.controller;
import com.hemanta.portfolio.entity.ContactMessage;import com.hemanta.portfolio.repository.ContactMessageRepository;import org.springframework.web.bind.annotation.*;import java.util.List;
@RestController @RequestMapping("/api/v1/admin/contact") public class AdminContactController{private final ContactMessageRepository repo;public AdminContactController(ContactMessageRepository r){repo=r;}@GetMapping public List<ContactMessage> all(){return repo.findAll();}}
