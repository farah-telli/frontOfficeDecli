import java.time.LocalDateTime;

public class Reservation {
    private Long id;
    private String childName;
    private String parentName;
    private String phone;
    private String moduleName;
    private String cobuildSpaceName;
    private String sessionTime;
    private LocalDateTime sessionDate;
    private boolean annule;
    private String status;
    private boolean selected;

    // Default constructor
    public Reservation() {}

    // Constructor with required fields
    public Reservation(String childName, String parentName, String phone,
                     String moduleName, String cobuildSpaceName,
                     String sessionTime, LocalDateTime sessionDate,
                     boolean annule, String status) {
        this.childName = childName;
        this.parentName = parentName;
        this.phone = phone;
        this.moduleName = moduleName;
        this.cobuildSpaceName = cobuildSpaceName;
        this.sessionTime = sessionTime;
        this.sessionDate = sessionDate;
        this.annule = annule;
        this.status = status;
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

    public boolean isAnnule() { return annule; }
    public void setAnnule(boolean annule) { this.annule = annule; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public boolean isSelected() { return selected; }
    public void setSelected(boolean selected) { this.selected = selected; }
}
