import java.util.List;

public class FilterGroup {
    private String label;
    private String key;
    private List<FilterOption> options;
    private boolean multiple;
    private String type; // "select", "date", "text"

    // Default constructor
    public FilterGroup() {}

    // Constructor with required fields
    public FilterGroup(String label, String key, List<FilterOption> options) {
        this.label = label;
        this.key = key;
        this.options = options;
        this.multiple = false;
        this.type = "select";
    }

    // Constructor with all fields
    public FilterGroup(String label, String key, List<FilterOption> options,
                      boolean multiple, String type) {
        this.label = label;
        this.key = key;
        this.options = options;
        this.multiple = multiple;
        this.type = type;
    }

    // Getters and Setters
    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }

    public String getKey() { return key; }
    public void setKey(String key) { this.key = key; }

    public List<FilterOption> getOptions() { return options; }
    public void setOptions(List<FilterOption> options) { this.options = options; }

    public boolean isMultiple() { return multiple; }
    public void setMultiple(boolean multiple) { this.multiple = multiple; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    // Utility methods
    public FilterOption getOptionByValue(String value) {
        if (options == null) return null;
        return options.stream()
                     .filter(option -> value.equals(option.getValue()))
                     .findFirst()
                     .orElse(null);
    }

    public boolean hasOption(String value) {
        return getOptionByValue(value) != null;
    }

    public void addOption(FilterOption option) {
        if (options == null) {
            options = new java.util.ArrayList<>();
        }
        options.add(option);
    }

    public void removeOption(String value) {
        if (options != null) {
            options.removeIf(option -> value.equals(option.getValue()));
        }
    }
}
