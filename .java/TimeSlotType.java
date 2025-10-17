public enum TimeSlotType {
    MORNING("08-12"),
    AFTERNOON("13-16");

    private final String timeRange;

    TimeSlotType(String timeRange) {
        this.timeRange = timeRange;
    }

    public String getTimeRange() {
        return timeRange;
    }

    @Override
    public String toString() {
        return timeRange;
    }

    public static TimeSlotType fromTimeString(String time) {
        if (time == null) return null;

        String[] morningHours = {"08", "09", "10", "11"};
        String[] afternoonHours = {"13", "14", "15", "16"};

        for (String hour : morningHours) {
            if (time.contains(hour)) {
                return MORNING;
            }
        }

        for (String hour : afternoonHours) {
            if (time.contains(hour)) {
                return AFTERNOON;
            }
        }

        return null;
    }

    public String[] getAvailableHours() {
        switch (this) {
            case MORNING:
                return new String[]{"08:00", "09:00", "10:00", "11:00"};
            case AFTERNOON:
                return new String[]{"13:00", "14:00", "15:00", "16:00"};
            default:
                return new String[]{};
        }
    }
}
