package com.ticketBooking.service;

import com.ticketBooking.dto.SeatRequest;
import com.ticketBooking.dto.SeatResponse;
import java.util.List;

public interface SeatService {
    List<SeatResponse> getAllSeats();
    SeatResponse getSeatById(Long id);
    SeatResponse createSeat(SeatRequest dto);
    SeatResponse updateSeat(Long id, SeatRequest dto);
    void deleteSeat(Long id);
}
