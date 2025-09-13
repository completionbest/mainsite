package com.example.videoaggregator.service;

import com.example.videoaggregator.dto.ActorRequestDTO;
import com.example.videoaggregator.entity.Actor;
import com.example.videoaggregator.repository.ActorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // <-- CORRECT IMPORT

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
        return actorRepository.findAll().stream()
                .flatMap(actor -> actor.getAttributes().stream())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    @Transactional
    public Actor saveActorFromDTO(ActorRequestDTO actorDTO) {
        Actor newActor = new Actor();
        newActor.setName(actorDTO.getName());
        newActor.setThumbnailUrl(actorDTO.getThumbnailUrl());
        newActor.setAttributes(actorDTO.getAttributes());
        return actorRepository.save(newActor);
    }

    public Actor getActorById(Long id) {
        return actorRepository.findById(id).orElse(null);
    }

    @Transactional
    public void deleteActor(Long id) {
        if (actorRepository.existsById(id)) {
            actorRepository.deleteById(id);
        }
    }

    @Transactional
    public Actor updateActorFromDTO(Long id, ActorRequestDTO actorDTO) {
        return actorRepository.findById(id)
                .map(actorToUpdate -> {
                    actorToUpdate.setName(actorDTO.getName());
                    actorToUpdate.setThumbnailUrl(actorDTO.getThumbnailUrl());
                    actorToUpdate.setAttributes(actorDTO.getAttributes());
                    return actorRepository.save(actorToUpdate);
                })
                .orElse(null);
    }
}