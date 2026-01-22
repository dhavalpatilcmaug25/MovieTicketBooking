package com.ticketBooking.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ShowtimeRequest {
    private Long movieId;
    private Long theatreId;
    private LocalDateTime startTime;
    private Long priceInr;
}
