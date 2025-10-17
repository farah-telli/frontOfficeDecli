public class FilterOption {
    private String label;
    private String value;
    private Integer count;

    // Default constructor
    public FilterOption() {}

    // Constructor with label and value
    public FilterOption(String label, String value) {
        this.label = label;
        this.value = value;
    }

    // Constructor with all fields
    public FilterOption(String label, String value, Integer count) {
        this.label = label;
        this.value = value;
        this.count = count;
    }

    // Getters and Setters
    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }

    public String getValue() { return value; }
    public void setValue(String value) { this.value = value; }

    public Integer getCount() { return count; }
    public void setCount(Integer count) { this.count = count; }

    // Utility methods
    public boolean hasCount() {
        return count != null && count > 0;
    }

    public String getDisplayLabel() {
        if (hasCount()) {
            return label + " (" + count + ")";
        }
        return label;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;

        FilterOption that = (FilterOption) obj;
        return value != null ? value.equals(that.value) : that.value == null;
    }

    @Override
    public int hashCode() {
        return value != null ? value.hashCode() : 0;
    }

    @Override
    public String toString() {
        return getDisplayLabel();
    }
}
