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
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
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

    public List<String> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(Category::getName)
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    public Video getVideoById(Long id) {
        return videoRepository.findById(id).orElse(null);
    }

    @Transactional
    public void deleteVideo(Long id) {
        if (videoRepository.existsById(id)) {
            videoRepository.deleteById(id);
            logger.info("Deleted video with ID: {}", id);
        } else {
            logger.warn("Attempted to delete non-existent video with ID: {}", id);
        }
    }

    // --- THIS METHOD CONTAINS THE FIX ---
    @Transactional
    public Video updateVideoFromDTO(Long id, VideoRequestDTO videoDTO) {
        Video videoToUpdate = videoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Video not found with id: " + id));

        logger.info("Updating video with ID: {}", id);
        
        // Update basic video fields
        videoToUpdate.setTitle(videoDTO.getTitle());
        videoToUpdate.setThumbnailUrl(videoDTO.getThumbnailUrl());
        videoToUpdate.setDescription(videoDTO.getDescription());
        videoToUpdate.setLink1(videoDTO.getLink1());
        videoToUpdate.setLink2(videoDTO.getLink2());
        videoToUpdate.setLink3(videoDTO.getLink3());
        videoToUpdate.setLink4(videoDTO.getLink4());

        // The logic for updating associations is now IDENTICAL to the create logic,
        // ensuring actor attributes are always refreshed on every update.
        updateVideoAssociations(videoToUpdate, videoDTO);

        return videoRepository.save(videoToUpdate);
    }
    
    @Transactional
    public Video saveVideoFromDTO(VideoRequestDTO videoDTO) {
        logger.info("Processing new video DTO: {}", videoDTO);
        Video video = new Video();
        video.setTitle(videoDTO.getTitle());
        video.setThumbnailUrl(videoDTO.getThumbnailUrl());
        video.setDescription(videoDTO.getDescription());
        video.setLink1(videoDTO.getLink1());
        video.setLink2(videoDTO.getLink2());
        video.setLink3(videoDTO.getLink3());
        video.setLink4(videoDTO.getLink4());

        updateVideoAssociations(video, videoDTO);

        return videoRepository.save(video);
    }
    
    private void updateVideoAssociations(Video video, VideoRequestDTO videoDTO) {
        // 1. Update actors based on the form submission
        List<Long> actorIds = videoDTO.getActorIds() != null ? videoDTO.getActorIds() : Collections.emptyList();
        List<Actor> actors = actorRepository.findAllById(actorIds);
        video.setActors(actors);

        // 2. Start with manual categories from the form
        Set<String> finalCategoryNames = new LinkedHashSet<>();
        if (videoDTO.getCategoryNames() != null) {
            finalCategoryNames.addAll(videoDTO.getCategoryNames());
        }

        // 3. Add all attributes from the *currently selected* actors
        for (Actor actor : actors) {
            if (actor.getAttributes() != null) {
                finalCategoryNames.addAll(actor.getAttributes());
            }
        }
        
        // 4. Find or create the categories and associate them with the video
        List<Category> categories = new ArrayList<>();
        for (String name : finalCategoryNames) {
            Category category = categoryRepository.findByName(name)
                .orElseGet(() -> {
                    Category newCategory = new Category();
                    newCategory.setName(name);
                    return categoryRepository.save(newCategory);
                });
            categories.add(category);
        }
        video.setCategories(categories);
    }
}