package com.ticketBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.ticketBooking.entities.Booking;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    @Query("SELECT DISTINCT b FROM Booking b LEFT JOIN FETCH b.user LEFT JOIN FETCH b.showtime s LEFT JOIN FETCH s.movie LEFT JOIN FETCH s.theatre")
    List<Booking> findAllWithDetails();
    
    @Query("SELECT DISTINCT b FROM Booking b LEFT JOIN FETCH b.user LEFT JOIN FETCH b.showtime s LEFT JOIN FETCH s.movie LEFT JOIN FETCH s.theatre WHERE b.id = :id")
    Optional<Booking> findByIdWithDetails(Long id);
}
