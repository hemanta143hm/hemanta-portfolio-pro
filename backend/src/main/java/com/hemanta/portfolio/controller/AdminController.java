package com.hemanta.portfolio.controller;import org.springframework.security.core.Authentication;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestController @RequestMapping("/api/v1/admin") public class AdminController{@GetMapping("/me") public Map<String,String> me(Authentication a){return Map.of("username",a.getName(),"role","OWNER");}}
