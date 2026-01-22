package com.ticketBooking.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ticketBooking.customException.ResourceNotFoundException;
import com.ticketBooking.dto.BookingRequest;
import com.ticketBooking.dto.BookingResponse;
import com.ticketBooking.dto.ShowtimeResponse;
import com.ticketBooking.entities.*;
import com.ticketBooking.enums.BookingStatus;
import com.ticketBooking.repository.*;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final ShowtimeRepository showtimeRepository;
    private final ModelMapper modelMapper;

    @Override
    public BookingResponse createBooking(BookingRequest dto) {
        Booking booking = new Booking();
        booking.setUser(userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found")));
        booking.setShowtime(showtimeRepository.findById(dto.getShowtimeId())
                .orElseThrow(() -> new ResourceNotFoundException("Showtime not found")));
        booking.setTotalAmountInr(dto.getTotalAmountInr());
        booking.setBooking(BookingStatus.CONFIRMED);

        Booking savedBooking = bookingRepository.save(booking);

        return toBookingResponse(savedBooking);
    }
    
    private BookingResponse toBookingResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setId(booking.getId());
        response.setUserId(booking.getUser().getId());
        response.setUserName(booking.getUser().getName());
        response.setShowtimeId(booking.getShowtime().getId());
        response.setTotalAmountInr(booking.getTotalAmountInr());
        response.setBookingStatus(booking.getBooking());
        response.setCreatedAt(booking.getCreatedAt());
        response.setUpdatedAt(booking.getUpdatedAt());
        
        // Map showtime with full details
        ShowtimeResponse showtimeResponse = new ShowtimeResponse();
        showtimeResponse.setId(booking.getShowtime().getId());
        showtimeResponse.setMovieTitle(booking.getShowtime().getMovie().getTitle());
        showtimeResponse.setTheatreId(booking.getShowtime().getTheatre().getId());
        showtimeResponse.setTheatreName(booking.getShowtime().getTheatre().getName());
        showtimeResponse.setTheatreCity(booking.getShowtime().getTheatre().getCity());
        showtimeResponse.setStartTime(booking.getShowtime().getStartTime());
        showtimeResponse.setPriceInr(booking.getShowtime().getPriceInr());
        showtimeResponse.setCreatedAt(booking.getShowtime().getCreatedAt());
        showtimeResponse.setUpdatedAt(booking.getShowtime().getUpdatedAt());
        response.setShowtime(showtimeResponse);
        
        return response;
    }

    @Override
    public BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        return toBookingResponse(booking);
    }

    @Override
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAllWithDetails()
                .stream()
                .map(this::toBookingResponse)
                .toList();
    }

    @Override
    public void cancelBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        booking.setBooking(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }
}
