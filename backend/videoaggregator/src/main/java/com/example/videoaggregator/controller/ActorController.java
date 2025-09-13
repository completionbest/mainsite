package com.example.videoaggregator.controller;

import com.example.videoaggregator.dto.ActorRequestDTO;
import com.example.videoaggregator.entity.Actor;
import com.example.videoaggregator.service.ActorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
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

    @PostMapping
    public Actor addActor(@RequestBody ActorRequestDTO actorDTO) {
        return actorService.saveActorFromDTO(actorDTO);
    }

    // --- NEW ENDPOINTS ---

    @GetMapping("/{id}")
    public ResponseEntity<Actor> getActorById(@PathVariable Long id) {
        Actor actor = actorService.getActorById(id);
        return actor != null ? ResponseEntity.ok(actor) : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Actor> updateActor(@PathVariable Long id, @RequestBody ActorRequestDTO actorDTO) {
        Actor updatedActor = actorService.updateActorFromDTO(id, actorDTO);
        return updatedActor != null ? ResponseEntity.ok(updatedActor) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteActor(@PathVariable Long id) {
        actorService.deleteActor(id);
        return ResponseEntity.noContent().build(); // Use 204 No Content for successful deletion
    }
}