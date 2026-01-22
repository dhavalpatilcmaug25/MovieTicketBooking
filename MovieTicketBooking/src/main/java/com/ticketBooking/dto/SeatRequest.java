package com.ticketBooking.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SeatRequest {
    private Long theatreId;
    private String rowLabel;
    private Integer seatNumber;
}
