package com.example.videoaggregator.controller;

import com.example.videoaggregator.dto.VideoRequestDTO;
import com.example.videoaggregator.entity.Video;
import com.example.videoaggregator.service.VideoService;
import org.springframework.beans.factory.annotation.Autowired;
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
        return videoService.saveVideoFromDTO(videoDTO); // Updated method name
    }
}