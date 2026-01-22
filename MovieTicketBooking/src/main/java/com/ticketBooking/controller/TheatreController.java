package com.ticketBooking.controller;

import com.ticketBooking.dto.TheatreRequest;
import com.ticketBooking.service.TheatreService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/theatres")
public class TheatreController {

    private final TheatreService theatreService;

    public TheatreController(TheatreService theatreService) {
        this.theatreService = theatreService;
    }

    @GetMapping
    public ResponseEntity<?> getAllTheatres() {
        return ResponseEntity.ok(theatreService.getAllTheatres());
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> getTheatreById(@PathVariable Long id) {
        return ResponseEntity.ok(theatreService.getTheatreById(id));
    }

    @PostMapping
    public ResponseEntity<?> createTheatre(@RequestBody TheatreRequest dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(theatreService.createTheatre(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTheatre(@PathVariable Long id, @RequestBody TheatreRequest dto) {
        return ResponseEntity.ok(theatreService.updateTheatre(id, dto));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTheatre(@PathVariable Long id) {
        theatreService.deleteTheatre(id);
        return ResponseEntity.noContent().build();
    }
}
