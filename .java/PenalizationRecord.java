package com.declitech.organisateur.dto;

import java.time.LocalDateTime;
import com.declitech.organisateur.enums.SessionStatus;

public class PenalizationRecord {
    private Long id;
    private String childName;
    private String parentName;
    private String phone;
    private String moduleName;
    private String cobuildSpaceName;
    private String sessionTime;
    private LocalDateTime sessionDate;
    private SessionStatus status;
    private boolean active;
    private boolean selected;

    // Default constructor
    public PenalizationRecord() {}

    // Constructor with required fields
    public PenalizationRecord(String childName, String parentName, String phone,
                            String moduleName, String cobuildSpaceName,
                            String sessionTime, LocalDateTime sessionDate,
                            SessionStatus status, boolean active) {
        this.childName = childName;
        this.parentName = parentName;
        this.phone = phone;
        this.moduleName = moduleName;
        this.cobuildSpaceName = cobuildSpaceName;
        this.sessionTime = sessionTime;
        this.sessionDate = sessionDate;
        this.status = status;
        this.active = active;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getChildName() { return childName; }
    public void setChildName(String childName) { this.childName = childName; }

    public String getParentName() { return parentName; }
    public void setParentName(String parentName) { this.parentName = parentName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }

    public String getCobuildSpaceName() { return cobuildSpaceName; }
    public void setCobuildSpaceName(String cobuildSpaceName) { this.cobuildSpaceName = cobuildSpaceName; }

    public String getSessionTime() { return sessionTime; }
    public void setSessionTime(String sessionTime) { this.sessionTime = sessionTime; }

    public LocalDateTime getSessionDate() { return sessionDate; }
    public void setSessionDate(LocalDateTime sessionDate) { this.sessionDate = sessionDate; }

    public SessionStatus getStatus() { return status; }
    public void setStatus(SessionStatus status) { this.status = status; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public boolean isSelected() { return selected; }
    public void setSelected(boolean selected) { this.selected = selected; }
}
