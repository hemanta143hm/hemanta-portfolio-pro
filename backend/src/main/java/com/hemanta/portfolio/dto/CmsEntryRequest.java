package com.hemanta.portfolio.dto;
import jakarta.validation.constraints.*;
public record CmsEntryRequest(@NotBlank @Size(max=60) String module,@NotBlank @Size(max=180) String slug,@NotBlank @Size(max=180) String title,@Size(max=1200) String summary,String dataJson,boolean published,boolean featured,int sortOrder){}
