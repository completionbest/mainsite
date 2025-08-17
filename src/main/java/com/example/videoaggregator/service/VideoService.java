package com.example.videoaggregator.service;

import com.example.videoaggregator.dto.VideoRequestDTO;
import com.example.videoaggregator.entity.Actor;
import com.example.videoaggregator.entity.Category;
import com.example.videoaggregator.entity.Video;
import com.example.videoaggregator.repository.ActorRepository;
import com.example.videoaggregator.repository.CategoryRepository;
import com.example.videoaggregator.repository.VideoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class VideoService {
    private static final Logger logger = LoggerFactory.getLogger(VideoService.class);

    @Autowired
    private VideoRepository videoRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ActorRepository actorRepository;

    public List<Video> getAllVideos() {
        return videoRepository.findAll();
    }

    public Video getVideoById(Long id) {
        return videoRepository.findById(id).orElse(null);
    }

    public List<Video> getVideosByActor(Long actorId) {
        return videoRepository.findByActorsId(actorId);
    }

    public List<Video> getVideosByCategory(Long categoryId) {
        return videoRepository.findByCategoriesId(categoryId);
    }

    public List<Video> getVideosByActorAndCategories(Long actorId, List<Long> categoryIds) {
        return videoRepository.findByActorAndCategories(actorId, categoryIds);
    }

    public List<Video> getVideosByActorAndCategory(Long actorId, String categoryName) {
        return videoRepository.findByActorsIdAndCategoriesName(actorId, categoryName);
    }

    public List<String> getAllCategories() {
        List<String> categories = categoryRepository.findAll().stream()
                .map(Category::getName)
                .distinct()
                .collect(Collectors.toList());
        logger.info("Fetched categories: {}", categories);
        return categories;
    }

    public Video saveVideo(Video video) {
        if (video.getCategories() == null) {
            video.setCategories(new ArrayList<>());
        }

        List<Category> updatedCategories = new ArrayList<>(video.getCategories());

        video.getActors().forEach(actor -> {
            actor.getAttributes().forEach(attribute -> {
                Optional<Category> existingCategory = categoryRepository.findByName(attribute);
                Category category = existingCategory.orElseGet(() -> {
                    Category newCategory = new Category();
                    newCategory.setName(attribute);
                    return categoryRepository.save(newCategory);
                });
                if (!updatedCategories.contains(category)) {
                    updatedCategories.add(category);
                }
            });
        });

        video.setCategories(updatedCategories);
        return videoRepository.save(video);
    }

    public Video saveVideoFromDTO(VideoRequestDTO videoDTO) {
        logger.info("Processing video DTO: {}", videoDTO);
        Video video = new Video();
        video.setTitle(videoDTO.getTitle());
        video.setThumbnailUrl(videoDTO.getThumbnailUrl());
        video.setDescription(videoDTO.getDescription());
        video.setLink1(videoDTO.getLink1());
        video.setLink2(videoDTO.getLink2());
        video.setLink3(videoDTO.getLink3());
        video.setLink4(videoDTO.getLink4());

        // Map actor IDs to Actor entities with null check
        List<Long> actorIds = videoDTO.getActorIds() != null ? videoDTO.getActorIds() : new ArrayList<>();
        List<Actor> actors = new ArrayList<>();
        for (Long id : actorIds) {
            logger.debug("Fetching actor with ID: {}", id);
            Optional<Actor> actorOpt = actorRepository.findById(id);
            if (actorOpt.isPresent()) {
                actors.add(actorOpt.get());
            } else {
                logger.warn("Actor with ID {} not found. Skipping.", id);
            }
        }
        video.setActors(actors);

        // Map category names to Category entities, create if not found
        List<String> categoryNames = videoDTO.getCategoryNames() != null ? videoDTO.getCategoryNames() : new ArrayList<>();
        List<Category> categories = new ArrayList<>();
        for (String name : categoryNames) {
            logger.debug("Processing category: {}", name);
            Optional<Category> existing = categoryRepository.findByName(name);
            Category category = existing.orElseGet(() -> {
                Category newCategory = new Category();
                newCategory.setName(name);
                logger.info("Creating new category: {}", name);
                return categoryRepository.save(newCategory);
            });
            categories.add(category);
        }
        video.setCategories(categories);

        logger.info("Saving video: {}", video);
        try {
            return videoRepository.save(video);
        } catch (Exception e) {
            logger.error("Error saving video: {}", e.getMessage(), e);
            throw e;
        }
    }
}