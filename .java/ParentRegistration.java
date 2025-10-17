import java.time.LocalDateTime;

public class ParentRegistration {
    private Long id;
    private String parentName;
    private String cin;
    private String email;
    private String childName;
    private String phone;
    private LocalDateTime inscriptionDate;
    private LocalDateTime expirationDate;
    private String status;
    private boolean selected;

    // Default constructor
    public ParentRegistration() {}

    // Constructor with required fields
    public ParentRegistration(String parentName, String cin, String email,
                            String childName, String phone,
                            LocalDateTime inscriptionDate, LocalDateTime expirationDate,
                            String status) {
        this.parentName = parentName;
        this.cin = cin;
        this.email = email;
        this.childName = childName;
        this.phone = phone;
        this.inscriptionDate = inscriptionDate;
        this.expirationDate = expirationDate;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getParentName() { return parentName; }
    public void setParentName(String parentName) { this.parentName = parentName; }

    public String getCin() { return cin; }
    public void setCin(String cin) { this.cin = cin; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getChildName() { return childName; }
    public void setChildName(String childName) { this.childName = childName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public LocalDateTime getInscriptionDate() { return inscriptionDate; }
    public void setInscriptionDate(LocalDateTime inscriptionDate) { this.inscriptionDate = inscriptionDate; }

    public LocalDateTime getExpirationDate() { return expirationDate; }
    public void setExpirationDate(LocalDateTime expirationDate) { this.expirationDate = expirationDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public boolean isSelected() { return selected; }
    public void setSelected(boolean selected) { this.selected = selected; }

    // Utility methods
    public boolean isRegistrationExpired() {
        return LocalDateTime.now().isAfter(expirationDate);
    }

    public boolean isRegistrationExpiringSoon(int daysAhead) {
        LocalDateTime warningDate = LocalDateTime.now().plusDays(daysAhead);
        LocalDateTime now = LocalDateTime.now();
        return expirationDate.isBefore(warningDate) && expirationDate.isAfter(now);
    }

    public long getDaysUntilExpiry() {
        return java.time.Duration.between(LocalDateTime.now(), expirationDate).toDays();
    }

    public String formatCIN() {
        if (cin == null || cin.length() != 8) return cin;
        return cin.charAt(0) + " " + cin.substring(1, 4) + " " + cin.substring(4, 7) + " " + cin.substring(7);
    }

    public String formatPhone() {
        if (phone == null || phone.length() != 8) return phone;
        return phone.substring(0, 2) + " " + phone.substring(2, 5) + " " + phone.substring(5);
    }
}
