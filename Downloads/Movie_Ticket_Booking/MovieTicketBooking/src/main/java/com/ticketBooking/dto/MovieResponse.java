package com.ticketBooking.dto;

import lombok.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MovieResponse {
    private Long id;
    
    @JsonProperty("api_id")
    private String apiId;
    
    private String title;
    private String genre;
    
    @JsonProperty("duration_mins")
    private Integer durationMins;
    
    private String language;
    private String rating;
    private String description;
    
    @JsonProperty("poster_url")
    private String posterUrl;
    
    private List<ShowtimeResponse> showtimes;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}