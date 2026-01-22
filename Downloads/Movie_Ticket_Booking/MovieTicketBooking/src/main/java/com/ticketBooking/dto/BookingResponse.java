package com.ticketBooking.dto;

import lombok.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import com.ticketBooking.enums.BookingStatus;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    
    @JsonProperty("user_id")
    private Long userId;
    
    @JsonProperty("user_name")
    private String userName;
    
    @JsonProperty("showtime_id")
    private Long showtimeId;
    
    private ShowtimeResponse showtime;
    
    @JsonProperty("total_amount_inr")
    private Long totalAmountInr;
    
    @JsonProperty("booking_status")
    private BookingStatus bookingStatus;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
