package com.ticketBooking.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TheatreResponse {
    private Long id;
    private String name;
    private String city;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
