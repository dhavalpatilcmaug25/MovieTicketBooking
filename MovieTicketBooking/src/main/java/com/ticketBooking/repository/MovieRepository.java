package com.ticketBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.ticketBooking.entities.Movie;

import java.util.Optional;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {
    
    @Query("SELECT DISTINCT m FROM Movie m LEFT JOIN FETCH m.showtimes s LEFT JOIN FETCH s.theatre WHERE m.id = :id")
    Optional<Movie> findByIdWithShowtimes(@Param("id") Long id);
}
