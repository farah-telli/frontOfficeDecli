# Organisateur Java DTO Classes

This directory contains Java DTO (Data Transfer Object) classes that correspond to the TypeScript interfaces created for the organisateur components.

## Created DTO Classes

### Main Entity DTOs
- `PenalizationRecord.java` - DTO for penalty records
- `PenalizationHistory.java` - DTO for penalty history tracking
- `Reservation.java` - DTO for reservation data
- `SessionAttendance.java` - Base DTO for attendance tracking
- `AbsenceRecord.java` - DTO for absence records (extends SessionAttendance)
- `PresenceRecord.java` - DTO for presence records (extends SessionAttendance)
- `ParentRegistration.java` - DTO for parent registration data

### Enums
- `SessionStatus.java` - Enum for session statuses (RESERVED, CANCELLED, PRESENT, ABSENT, PENALIZED)
- `TimeSlotType.java` - Enum for time slots (MORNING: 08-12, AFTERNOON: 13-16)

### Utility Classes
- `AttendanceUtils.java` - Utility class with time slot calculations and session management

### API Response Classes
- `OrganisateurApiResponse.java` - Generic API response wrapper
- `PaginationInfo.java` - Pagination information for API responses
- `FilterGroup.java` - Filter group configuration for dynamic filtering
- `FilterOption.java` - Individual filter option with label, value, and count

## Usage

These DTOs can be used in your Spring Boot backend to:
- Transfer data between layers (Controller ↔ Service ↔ Repository)
- Serialize/deserialize JSON responses
- Validate incoming request data
- Map between entities and API responses

### Example Usage in Controller

```java
@RestController
@RequestMapping("/api/organisateur")
public class OrganisateurController {

    @GetMapping("/reservations")
    public OrganisateurApiResponse<Reservation> getReservations(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        List<Reservation> reservations = reservationService.getAllReservations(page, size);
        PaginationInfo pagination = new PaginationInfo(page, size, 100, 10, true, false, reservations.size());

        return OrganisateurApiResponse.success("Reservations retrieved successfully", reservations)
                .setPagination(pagination);
    }
}
```

### Example Usage in Service

```java
@Service
public class PenalizationService {

    public List<PenalizationRecord> getActivePenalizations() {
        return penalizationRepository.findByActiveTrue()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private PenalizationRecord mapToDTO(PenalizationEntity entity) {
        return new PenalizationRecord(
            entity.getChildName(),
            entity.getParentName(),
            entity.getPhone(),
            entity.getModuleName(),
            entity.getCobuildSpaceName(),
            entity.getSessionTime(),
            entity.getSessionDate(),
            SessionStatus.fromString(entity.getStatus()),
            entity.isActive()
        );
    }
}
```

## Features

- ✅ **Type Safety** - Strongly typed with proper Java types
- ✅ **Validation Ready** - Can be easily extended with Bean Validation annotations
- ✅ **Serialization** - Compatible with Jackson for JSON conversion
- ✅ **Utility Methods** - Helper methods for common operations
- ✅ **Inheritance** - Proper use of inheritance for related DTOs
- ✅ **Documentation** - Clear structure and naming conventions

## Next Steps

1. Add Bean Validation annotations (`@NotNull`, `@Size`, etc.) for input validation
2. Create corresponding JPA entities if needed
3. Add custom serializers/deserializers for complex date handling
4. Implement builder patterns for complex DTO construction
5. Add Swagger/OpenAPI annotations for API documentation
