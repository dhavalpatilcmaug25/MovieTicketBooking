package com.ticketBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ticketBooking.customException.ResourceNotFoundException;
import com.ticketBooking.dto.SeatRequest;
import com.ticketBooking.dto.SeatResponse;
import com.ticketBooking.entities.*;
import com.ticketBooking.repository.*;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class SeatServiceImpl implements SeatService {

    private final SeatRepository seatRepository;
    private final TheatreRepository theatreRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<SeatResponse> getAllSeats() {
        return seatRepository.findAll()
                .stream()
                .map(this::toSeatResponse)
                .collect(Collectors.toList());
    }

    @Override
    public SeatResponse getSeatById(Long id) {
        Seat seat = seatRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Seat not found"));
        return toSeatResponse(seat);
    }

    private SeatResponse toSeatResponse(Seat seat) {
        SeatResponse response = new SeatResponse();
        response.setId(seat.getId());
        response.setTheatreId(seat.getTheatre().getId());
        response.setTheatreName(seat.getTheatre().getName());
        response.setTheatreCity(seat.getTheatre().getCity());
        response.setRowLabel(seat.getRowLabel());
        response.setSeatNumber(seat.getSeatNumber());
        response.setStatus("available");
        response.setCreatedAt(seat.getCreatedAt());
        response.setUpdatedAt(seat.getUpdatedAt());
        return response;
    }

    @Override
    public SeatResponse createSeat(SeatRequest dto) {
        Seat seat = new Seat();
        seat.setTheatre(theatreRepository.findById(dto.getTheatreId())
                .orElseThrow(() -> new RuntimeException("Theatre not found")));
        seat.setRowLabel(dto.getRowLabel());
        seat.setSeatNumber(dto.getSeatNumber());

        Seat saved = seatRepository.save(seat);
        return toSeatResponse(saved);
    }

    @Override
    public SeatResponse updateSeat(Long id, SeatRequest dto) {
        Seat existing = seatRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Seat not found"));

        existing.setTheatre(theatreRepository.findById(dto.getTheatreId())
                .orElseThrow(() -> new ResourceNotFoundException("Theatre not found")));
        existing.setRowLabel(dto.getRowLabel());
        existing.setSeatNumber(dto.getSeatNumber());

        Seat updated = seatRepository.save(existing);
        return toSeatResponse(updated);
    }

    @Override
    public void deleteSeat(Long id) {
        seatRepository.deleteById(id);
    }
}
