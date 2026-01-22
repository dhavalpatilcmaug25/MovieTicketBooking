package com.ticketBooking.dto;

import lombok.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SeatResponse {
    private Long id;
    
    @JsonProperty("theatre_id")
    private Long theatreId;
    
    @JsonProperty("theatre_name")
    private String theatreName;
    
    @JsonProperty("theatre_city")
    private String theatreCity;
    
    @JsonProperty("row_label")
    private String rowLabel;
    
    @JsonProperty("seat_number")
    private Integer seatNumber;
    
    @JsonProperty("status")
    private String status;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
