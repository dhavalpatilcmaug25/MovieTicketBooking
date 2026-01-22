package com.ticketBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ticketBooking.customException.ResourceNotFoundException;
import com.ticketBooking.dto.ShowtimeRequest;
import com.ticketBooking.dto.ShowtimeResponse;
import com.ticketBooking.entities.*;
import com.ticketBooking.repository.*;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class ShowtimeServiceImpl implements ShowtimeService {

    private final ShowtimeRepository showtimeRepository;
    private final MovieRepository movieRepository;
    private final TheatreRepository theatreRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<ShowtimeResponse> getAllShowtimes() {
        return showtimeRepository.findAll()
                .stream()
                .map(this::toShowtimeResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ShowtimeResponse getShowtimeById(Long id) {
        Showtime showtime = showtimeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Showtime not found"));
        return toShowtimeResponse(showtime);
    }

    private ShowtimeResponse toShowtimeResponse(Showtime showtime) {
        ShowtimeResponse response = new ShowtimeResponse();
        response.setId(showtime.getId());
        response.setMovieTitle(showtime.getMovie().getTitle());
        response.setTheatreName(showtime.getTheatre().getName());
        response.setTheatreCity(showtime.getTheatre().getCity());
        response.setStartTime(showtime.getStartTime());
        response.setPriceInr(showtime.getPriceInr());
        response.setCreatedAt(showtime.getCreatedAt());
        response.setUpdatedAt(showtime.getUpdatedAt());
        return response;
    }

    @Override
    public ShowtimeResponse createShowtime(ShowtimeRequest dto) {
        Showtime showtime = new Showtime();
        showtime.setMovie(movieRepository.findById(dto.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found")));
        showtime.setTheatre(theatreRepository.findById(dto.getTheatreId())
                .orElseThrow(() -> new ResourceNotFoundException("Theatre not found")));
        showtime.setStartTime(dto.getStartTime());
        showtime.setPriceInr(dto.getPriceInr());

        Showtime saved = showtimeRepository.save(showtime);
        return toShowtimeResponse(saved);
    }

    @Override
    public ShowtimeResponse updateShowtime(Long id, ShowtimeRequest dto) {
        Showtime existing = showtimeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Showtime not found"));

        existing.setMovie(movieRepository.findById(dto.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found")));
        existing.setTheatre(theatreRepository.findById(dto.getTheatreId())
                .orElseThrow(() -> new ResourceNotFoundException("Theatre not found")));
        existing.setStartTime(dto.getStartTime());
        existing.setPriceInr(dto.getPriceInr());

        Showtime updated = showtimeRepository.save(existing);
        return toShowtimeResponse(updated);
    }

    @Override
    public void deleteShowtime(Long id) {
        showtimeRepository.deleteById(id);
    }
}
