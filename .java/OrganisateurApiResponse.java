import java.util.List;
import java.util.Map;

public class OrganisateurApiResponse<T> {
    private boolean success;
    private String message;
    private List<T> data;
    private PaginationInfo pagination;
    private List<FilterGroup> filters;
    private Map<String, Integer> summary;
    private String timestamp;
    private String error;

    // Default constructor
    public OrganisateurApiResponse() {}

    // Constructor for success responses
    public OrganisateurApiResponse(boolean success, String message, List<T> data) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.timestamp = java.time.LocalDateTime.now().toString();
    }

    // Getters and Setters
    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public List<T> getData() { return data; }
    public void setData(List<T> data) { this.data = data; }

    public PaginationInfo getPagination() { return pagination; }
    public void setPagination(PaginationInfo pagination) { this.pagination = pagination; }

    public List<FilterGroup> getFilters() { return filters; }
    public void setFilters(List<FilterGroup> filters) { this.filters = filters; }

    public Map<String, Integer> getSummary() { return summary; }
    public void setSummary(Map<String, Integer> summary) { this.summary = summary; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }

    public String getError() { return error; }
    public void setError(String error) { this.error = error; }

    // Static factory methods
    public static <T> OrganisateurApiResponse<T> success(String message, List<T> data) {
        return new OrganisateurApiResponse<>(true, message, data);
    }

    public static <T> OrganisateurApiResponse<T> success(List<T> data) {
        return new OrganisateurApiResponse<>(true, "Success", data);
    }

    public static <T> OrganisateurApiResponse<T> error(String message) {
        OrganisateurApiResponse<T> response = new OrganisateurApiResponse<>();
        response.setSuccess(false);
        response.setMessage(message);
        response.setTimestamp(java.time.LocalDateTime.now().toString());
        return response;
    }

    public static <T> OrganisateurApiResponse<T> error(String message, String error) {
        OrganisateurApiResponse<T> response = error(message);
        response.setError(error);
        return response;
    }
}
