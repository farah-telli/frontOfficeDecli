import java.time.LocalDateTime;

public class AttendanceUtils {

    /**
     * Determines the time slot type from a given time string
     * @param time The time string (e.g., "13:00", "09:00")
     * @return TimeSlotType.MORNING for 08-12, TimeSlotType.AFTERNOON for 13-16, null otherwise
     */
    public static TimeSlotType getTrancheFromTime(String time) {
        if (time == null) return null;

        String[] morningHours = {"08", "09", "10", "11"};
        String[] afternoonHours = {"13", "14", "15", "16"};

        for (String hour : morningHours) {
            if (time.contains(hour)) {
                return TimeSlotType.MORNING;
            }
        }

        for (String hour : afternoonHours) {
            if (time.contains(hour)) {
                return TimeSlotType.AFTERNOON;
            }
        }

        return null;
    }

    /**
     * Gets all available time slots
     * @return Array of TimeSlotType values
     */
    public static TimeSlotType[] getTimeSlots() {
        return TimeSlotType.values();
    }

    /**
     * Checks if a session is currently active based on time
     * @param sessionTime The session time string
     * @param sessionDate The session date
     * @return true if session is currently active
     */
    public static boolean isSessionActive(String sessionTime, LocalDateTime sessionDate) {
        if (sessionTime == null || sessionDate == null) return false;

        LocalDateTime now = LocalDateTime.now();
        LocalDateTime sessionStart = sessionDate.withHour(getHourFromTime(sessionTime))
                                                .withMinute(getMinuteFromTime(sessionTime));

        // Session is active for 2 hours from start time
        LocalDateTime sessionEnd = sessionStart.plusHours(2);

        return now.isAfter(sessionStart) && now.isBefore(sessionEnd);
    }

    /**
     * Extracts hour from time string (e.g., "13:00" -> 13)
     * @param time Time string in format "HH:mm"
     * @return Hour as integer, or 0 if invalid
     */
    private static int getHourFromTime(String time) {
        try {
            return Integer.parseInt(time.split(":")[0]);
        } catch (Exception e) {
            return 0;
        }
    }

    /**
     * Extracts minute from time string (e.g., "13:00" -> 0)
     * @param time Time string in format "HH:mm"
     * @return Minute as integer, or 0 if invalid
     */
    private static int getMinuteFromTime(String time) {
        try {
            return Integer.parseInt(time.split(":")[1]);
        } catch (Exception e) {
            return 0;
        }
    }

    /**
     * Formats time slot for display
     * @param timeSlot The time slot type
     * @return Formatted string (e.g., "Matin (08h-12h)")
     */
    public static String formatTimeSlot(TimeSlotType timeSlot) {
        if (timeSlot == null) return "Non défini";

        switch (timeSlot) {
            case MORNING:
                return "Matin (08h-12h)";
            case AFTERNOON:
                return "Après-midi (13h-16h)";
            default:
                return timeSlot.getTimeRange();
        }
    }
}
