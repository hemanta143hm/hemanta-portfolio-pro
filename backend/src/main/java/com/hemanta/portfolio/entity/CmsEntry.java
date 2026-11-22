package com.hemanta.portfolio.entity;
import jakarta.persistence.*;import java.time.Instant;
@Entity @Table(name="cms_entries", uniqueConstraints=@UniqueConstraint(columnNames={"module_key","slug"}))
public class CmsEntry {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="module_key",nullable=false,length=60) private String module;
 @Column(nullable=false,length=180) private String slug;
 @Column(nullable=false,length=180) private String title;
 @Column(length=1200) private String summary;
 @Column(name="data_json",columnDefinition="text") private String dataJson="{}";
 private boolean published=true; private boolean featured=false; private int sortOrder=0;
 private Instant createdAt=Instant.now(); private Instant updatedAt=Instant.now();
 @PreUpdate void touch(){updatedAt=Instant.now();}
 public Long getId(){return id;} public String getModule(){return module;} public void setModule(String v){module=v;} public String getSlug(){return slug;} public void setSlug(String v){slug=v;} public String getTitle(){return title;} public void setTitle(String v){title=v;} public String getSummary(){return summary;} public void setSummary(String v){summary=v;} public String getDataJson(){return dataJson;} public void setDataJson(String v){dataJson=v;} public boolean isPublished(){return published;} public void setPublished(boolean v){published=v;} public boolean isFeatured(){return featured;} public void setFeatured(boolean v){featured=v;} public int getSortOrder(){return sortOrder;} public void setSortOrder(int v){sortOrder=v;} public Instant getCreatedAt(){return createdAt;} public Instant getUpdatedAt(){return updatedAt;}
}
