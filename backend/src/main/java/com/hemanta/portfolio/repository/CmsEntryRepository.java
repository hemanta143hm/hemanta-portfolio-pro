package com.hemanta.portfolio.repository;
import com.hemanta.portfolio.entity.CmsEntry;import org.springframework.data.jpa.repository.JpaRepository;import java.util.List;import java.util.Optional;
public interface CmsEntryRepository extends JpaRepository<CmsEntry,Long>{List<CmsEntry> findByModuleAndPublishedTrueOrderBySortOrderAscCreatedAtDesc(String module);List<CmsEntry> findByModuleOrderBySortOrderAscCreatedAtDesc(String module);Optional<CmsEntry> findByModuleAndSlugAndPublishedTrue(String module,String slug);}
