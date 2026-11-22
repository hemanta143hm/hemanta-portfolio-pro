package com.hemanta.portfolio.controller;
import com.hemanta.portfolio.entity.ContactMessage;
import com.hemanta.portfolio.repository.ContactMessageRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
@RestController @RequestMapping("/api/v1/contact")
public class ContactController {
 private final ContactMessageRepository repository;
 public ContactController(ContactMessageRepository repository){this.repository=repository;}
 public record ContactRequest(@NotBlank @Size(max=100) String name,@NotBlank @Email @Size(max=180) String email,@NotBlank @Size(max=180) String subject,@NotBlank @Size(max=4000) String message){}
 @PostMapping public Map<String,String> submit(@Valid @RequestBody ContactRequest request){
   if(request.name().contains("<")||request.message().contains("<")) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid input");
   repository.save(new ContactMessage(request.name().trim(),request.email().trim(),request.subject().trim(),request.message().trim()));
   return Map.of("status","received","message","Thank you. Your message has been saved.");
 }
}
