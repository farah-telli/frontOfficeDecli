package com.declitech.organisateur.dto;

import java.time.LocalDateTime;

public class PenalizationHistory {
    private Long id;
    private String parentName;
    private String childName;
    private String phone;
    private LocalDateTime dateActivation;
    private String explication;
    private LocalDateTime createdAt;

    // Default constructor
    public PenalizationHistory() {}

    // Constructor with required fields
    public PenalizationHistory(String parentName, String childName, String phone,
                             LocalDateTime dateActivation, String explication) {
        this.parentName = parentName;
        this.childName = childName;
        this.phone = phone;
        this.dateActivation = dateActivation;
        this.explication = explication;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getParentName() { return parentName; }
    public void setParentName(String parentName) { this.parentName = parentName; }

    public String getChildName() { return childName; }
    public void setChildName(String childName) { this.childName = childName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public LocalDateTime getDateActivation() { return dateActivation; }
    public void setDateActivation(LocalDateTime dateActivation) { this.dateActivation = dateActivation; }

    public String getExplication() { return explication; }
    public void setExplication(String explication) { this.explication = explication; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
