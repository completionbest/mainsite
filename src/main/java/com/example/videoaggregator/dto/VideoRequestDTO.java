package com.example.videoaggregator.dto;

import java.util.List;

public class VideoRequestDTO {
    private String title;
    private String thumbnailUrl;
    private String description;
    private String link1;
    private String link2;
    private String link3;
    private String link4;
    private List<Long> actorIds; // Array of actor IDs
    private List<String> categoryNames; // Array of category names

    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getThumbnailUrl() { return thumbnailUrl; }
    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getLink1() { return link1; }
    public void setLink1(String link1) { this.link1 = link1; }
    public String getLink2() { return link2; }
    public void setLink2(String link2) { this.link2 = link2; }
    public String getLink3() { return link3; }
    public void setLink3(String link3) { this.link3 = link3; }
    public String getLink4() { return link4; }
    public void setLink4(String link4) { this.link4 = link4; }
    public List<Long> getActorIds() { return actorIds; }
    public void setActorIds(List<Long> actorIds) { this.actorIds = actorIds; }
    public List<String> getCategoryNames() { return categoryNames; }
    public void setCategoryNames(List<String> categoryNames) { this.categoryNames = categoryNames; }
}