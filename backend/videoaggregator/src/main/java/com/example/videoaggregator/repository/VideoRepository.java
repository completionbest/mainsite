package com.example.videoaggregator.repository;

import com.example.videoaggregator.entity.Video;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface VideoRepository extends JpaRepository<Video, Long> {
    List<Video> findByActorsId(Long actorId);
    List<Video> findByCategoriesId(Long categoryId);

    @Query("SELECT v FROM Video v JOIN v.actors a JOIN v.categories c WHERE a.id = :actorId AND c.id IN :categoryIds")
    List<Video> findByActorAndCategories(@Param("actorId") Long actorId, @Param("categoryIds") List<Long> categoryIds);

    @Query("SELECT v FROM Video v JOIN v.actors a JOIN v.categories c WHERE a.id = :actorId AND c.name = :categoryName")
    List<Video> findByActorsIdAndCategoriesName(@Param("actorId") Long actorId, @Param("categoryName") String categoryName);
}