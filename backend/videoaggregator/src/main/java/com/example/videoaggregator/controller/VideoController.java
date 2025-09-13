package com.example.videoaggregator.controller;

import com.example.videoaggregator.dto.VideoRequestDTO;
import com.example.videoaggregator.entity.Video;
import com.example.videoaggregator.service.VideoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/videos")
public class VideoController {
    @Autowired
    private VideoService videoService;

    @GetMapping
    public List<Video> getAllVideos() {
        return videoService.getAllVideos();
    }

    @GetMapping("/categories")
    public List<String> getAllCategories() {
        return videoService.getAllCategories();
    }

    @PostMapping
    public Video addVideo(@RequestBody VideoRequestDTO videoDTO) {
        return videoService.saveVideoFromDTO(videoDTO);
    }

    // --- NEW ENDPOINTS ---

    @GetMapping("/{id}")
    public ResponseEntity<Video> getVideoById(@PathVariable Long id) {
        Video video = videoService.getVideoById(id);
        return video != null ? ResponseEntity.ok(video) : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Video> updateVideo(@PathVariable Long id, @RequestBody VideoRequestDTO videoDTO) {
        Video updatedVideo = videoService.updateVideoFromDTO(id, videoDTO);
        return updatedVideo != null ? ResponseEntity.ok(updatedVideo) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVideo(@PathVariable Long id) {
        videoService.deleteVideo(id);
        return ResponseEntity.noContent().build(); // Use 204 No Content for successful deletion
    }
}