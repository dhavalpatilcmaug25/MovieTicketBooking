package com.ticketBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.ticketBooking.entities.Theatre;

@Repository
public interface TheatreRepository extends JpaRepository<Theatre, Long> {
}