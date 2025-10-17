import java.time.LocalDateTime;

public class AbsenceRecord extends SessionAttendance {

    public AbsenceRecord() {
        super();
    }

    public AbsenceRecord(String childName, String parentName, String parentPhone,
                        String moduleName, String cobuildSpaceName,
                        String sessionTime, LocalDateTime sessionDate) {
        super(childName, parentName, parentPhone, moduleName,
              cobuildSpaceName, sessionTime, sessionDate, "Absence");
    }

    /**
     * Marks this absence as justified
     */
    public void markAsJustified() {
        // Could add additional properties for justification
        // For now, just keep the status as "Absence"
    }

    /**
     * Checks if this absence can be excused
     * @return true if absence occurred within the last 7 days
     */
    public boolean canBeExcused() {
        if (getSessionDate() == null) return false;
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusDays(7);
        return getSessionDate().isAfter(oneWeekAgo);
    }
}
