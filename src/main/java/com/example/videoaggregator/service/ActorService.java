package com.example.videoaggregator.service;

import com.example.videoaggregator.dto.ActorRequestDTO; // Import the DTO
import com.example.videoaggregator.entity.Actor;
import com.example.videoaggregator.repository.ActorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActorService {
    @Autowired
    private ActorRepository actorRepository;

    public List<Actor> getAllActors() {
        return actorRepository.findAll();
    }

    public List<String> getAllAttributes() {
        List<Actor> actors = actorRepository.findAll();
        if (actors.isEmpty()) {
            return Collections.emptyList();
        }
        return actors.stream()
                .flatMap(actor -> actor.getAttributes().stream())
                .distinct()
                .collect(Collectors.toList());
    }

    // This method can remain for internal use if needed
    public Actor saveActor(Actor actor) {
        return actorRepository.save(actor);
    }

    // Add this new method to process the DTO from the controller
    public Actor saveActorFromDTO(ActorRequestDTO actorDTO) {
        Actor newActor = new Actor();
        newActor.setName(actorDTO.getName());
        newActor.setThumbnailUrl(actorDTO.getThumbnailUrl());
        newActor.setAttributes(actorDTO.getAttributes());

        // Now save the properly constructed Actor entity
        Actor savedActor = actorRepository.save(newActor);
        System.out.println("Saved actor from DTO: " + savedActor.getId() + ", " + savedActor.getName());
        return savedActor;
    }
}