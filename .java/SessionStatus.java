public enum SessionStatus {
    RESERVED("Réservé"),
    CANCELLED("Annulé"),
    PRESENT("Présent"),
    ABSENT("Absence"),
    PENALIZED("Pénalisé");

    private final String displayName;

    SessionStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    @Override
    public String toString() {
        return displayName;
    }

    public static SessionStatus fromString(String status) {
        for (SessionStatus s : SessionStatus.values()) {
            if (s.displayName.equals(status) || s.name().equals(status)) {
                return s;
            }
        }
        throw new IllegalArgumentException("Unknown status: " + status);
    }
}
