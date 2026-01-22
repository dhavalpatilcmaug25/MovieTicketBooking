package com.ticketBooking.dto;

import lombok.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ShowtimeResponse {
    private Long id;
    
    @JsonProperty("movie_title")
    private String movieTitle;
    
    @JsonProperty("theatre_id")
    private Long theatreId;
    
    @JsonProperty("theatre_name")
    private String theatreName;
    
    @JsonProperty("theatre_city")
    private String theatreCity;
    
    @JsonProperty("start_time")
    private LocalDateTime startTime;
    
    @JsonProperty("price_inr")
    private Long priceInr;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}
