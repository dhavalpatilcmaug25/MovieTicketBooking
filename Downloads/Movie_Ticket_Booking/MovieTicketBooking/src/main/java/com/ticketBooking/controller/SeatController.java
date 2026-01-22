package com.ticketBooking.controller;

import com.ticketBooking.dto.SeatRequest;
import com.ticketBooking.service.SeatService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/seats")
public class SeatController {

    private final SeatService seatService;

    public SeatController(SeatService seatService) {
        this.seatService = seatService;
    }

    @GetMapping
    public ResponseEntity<?> getAllSeats() {
        return ResponseEntity.ok(seatService.getAllSeats());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getSeatById(@PathVariable Long id) {
        return ResponseEntity.ok(seatService.getSeatById(id));
    }

    // ✅ Create seat
    @PostMapping
    public ResponseEntity<?> createSeat(@RequestBody SeatRequest dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(seatService.createSeat(dto));
    }

    @PostMapping("/admin")
    public ResponseEntity<?> createSeatAdmin(@RequestBody SeatRequest dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(seatService.createSeat(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateSeat(@PathVariable Long id, @RequestBody SeatRequest dto) {
        return ResponseEntity.ok(seatService.updateSeat(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSeat(@PathVariable Long id) {
        seatService.deleteSeat(id);
        return ResponseEntity.noContent().build();
    }
}
