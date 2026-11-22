package com.hemanta.portfolio.entity;
import jakarta.persistence.*;
@Entity @Table(name="projects")
public class Project {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=120) private String title;
 @Column(nullable=false,unique=true,length=140) private String slug;
 @Column(nullable=false,length=600) private String summary;
 @Column(nullable=false,length=60) private String category;
 @Column(name="technologies",nullable=false,length=600) private String technologies="";
 @Column(name="github_url",length=500) private String githubUrl;
 @Column(name="live_url",length=500) private String liveUrl;
 @Column(nullable=false) private boolean featured=false;
 @Column(nullable=false) private boolean published=false;
 protected Project() {}
 public Long getId(){return id;} public String getTitle(){return title;} public String getSlug(){return slug;} public String getSummary(){return summary;} public String getCategory(){return category;} public String getTechnologies(){return technologies;} public String getGithubUrl(){return githubUrl;} public String getLiveUrl(){return liveUrl;} public boolean isFeatured(){return featured;} public boolean isPublished(){return published;}
 public void setTitle(String v){title=v;} public void setSlug(String v){slug=v;} public void setSummary(String v){summary=v;} public void setCategory(String v){category=v;} public void setTechnologies(String v){technologies=v;} public void setGithubUrl(String v){githubUrl=v;} public void setLiveUrl(String v){liveUrl=v;} public void setFeatured(boolean v){featured=v;} public void setPublished(boolean v){published=v;}
}
