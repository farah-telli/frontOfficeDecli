import java.time.LocalDateTime;

public class PresenceRecord extends SessionAttendance {

    public PresenceRecord() {
        super();
    }

    public PresenceRecord(String childName, String parentName, String parentPhone,
                         String moduleName, String cobuildSpaceName,
                         String sessionTime, LocalDateTime sessionDate) {
        super(childName, parentName, parentPhone, moduleName,
              cobuildSpaceName, sessionTime, sessionDate, "Présent");
    }

    /**
     * Records the check-in time for this presence
     * @param checkInTime The actual time the child checked in
     */
    public void recordCheckIn(LocalDateTime checkInTime) {
        // Could add check-in time tracking
        // For now, presence is simply marked
    }

    /**
     * Records the check-out time for this presence
     * @param checkOutTime The actual time the child checked out
     */
    public void recordCheckOut(LocalDateTime checkOutTime) {
        // Could add check-out time tracking
        // For now, presence is simply marked
    }

    /**
     * Checks if this presence record is from today
     * @return true if the session date is today
     */
    public boolean isFromToday() {
        if (getSessionDate() == null) return false;
        return getSessionDate().toLocalDate().equals(LocalDateTime.now().toLocalDate());
    }
}
