package com.ticketBooking.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingRequest {
    private Long userId;
    private Long showtimeId;
    private Long totalAmountInr;
}
