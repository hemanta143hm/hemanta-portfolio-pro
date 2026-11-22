package com.hemanta.portfolio.repository;
import com.hemanta.portfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ProjectRepository extends JpaRepository<Project,Long> { List<Project> findByPublishedTrueOrderByFeaturedDescIdDesc(); }
