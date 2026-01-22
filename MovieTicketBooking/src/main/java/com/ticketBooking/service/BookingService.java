package com.ticketBooking.service;

import com.ticketBooking.dto.BookingRequest;
import com.ticketBooking.dto.BookingResponse;
import java.util.List;

public interface BookingService {
    BookingResponse createBooking(BookingRequest dto);
    BookingResponse getBookingById(Long id); 
    List<BookingResponse> getAllBookings();
    void cancelBooking(Long id); 
}
