import java.time.LocalDateTime;

public class SessionAttendance {
    private Long id;
    private String childName;
    private String parentName;
    private String parentPhone;
    private String moduleName;
    private String cobuildSpaceName;
    private String sessionTime;
    private LocalDateTime sessionDate;
    private String status;
    private boolean selected;

    // Default constructor
    public SessionAttendance() {}

    // Constructor with required fields
    public SessionAttendance(String childName, String parentName, String parentPhone,
                           String moduleName, String cobuildSpaceName,
                           String sessionTime, LocalDateTime sessionDate, String status) {
        this.childName = childName;
        this.parentName = parentName;
        this.parentPhone = parentPhone;
        this.moduleName = moduleName;
        this.cobuildSpaceName = cobuildSpaceName;
        this.sessionTime = sessionTime;
        this.sessionDate = sessionDate;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getChildName() { return childName; }
    public void setChildName(String childName) { this.childName = childName; }

    public String getParentName() { return parentName; }
    public void setParentName(String parentName) { this.parentName = parentName; }

    public String getParentPhone() { return parentPhone; }
    public void setParentPhone(String parentPhone) { this.parentPhone = parentPhone; }

    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }

    public String getCobuildSpaceName() { return cobuildSpaceName; }
    public void setCobuildSpaceName(String cobuildSpaceName) { this.cobuildSpaceName = cobuildSpaceName; }

    public String getSessionTime() { return sessionTime; }
    public void setSessionTime(String sessionTime) { this.sessionTime = sessionTime; }

    public LocalDateTime getSessionDate() { return sessionDate; }
    public void setSessionDate(LocalDateTime sessionDate) { this.sessionDate = sessionDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public boolean isSelected() { return selected; }
    public void setSelected(boolean selected) { this.selected = selected; }
}
