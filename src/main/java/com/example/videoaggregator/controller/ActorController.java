package com.example.videoaggregator.controller;

import com.example.videoaggregator.dto.ActorRequestDTO; // Import the new DTO
import com.example.videoaggregator.entity.Actor;
import com.example.videoaggregator.service.ActorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/actors")
public class ActorController {
    @Autowired
    private ActorService actorService;

    @GetMapping
    public List<Actor> getAllActors() {
        return actorService.getAllActors();
    }

    @GetMapping("/attributes")
    public List<String> getAllAttributes() {
        return actorService.getAllAttributes();
    }

    // Change the method to accept the DTO
    @PostMapping
    public Actor addActor(@RequestBody ActorRequestDTO actorDTO) {
        // We will now update the service to handle the DTO
        return actorService.saveActorFromDTO(actorDTO);
    }
}