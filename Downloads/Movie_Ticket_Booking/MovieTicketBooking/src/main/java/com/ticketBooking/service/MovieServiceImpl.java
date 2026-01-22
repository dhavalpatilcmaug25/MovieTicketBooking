package com.ticketBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ticketBooking.customException.ResourceNotFoundException;
import com.ticketBooking.dto.MovieResponse;
import com.ticketBooking.dto.ShowtimeResponse;
import com.ticketBooking.entities.Movie;
import com.ticketBooking.repository.MovieRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class MovieServiceImpl implements MovieService {

    private final MovieRepository movieRepository;

    @Override
    public List<Movie> getAll() {
        return movieRepository.findAll();
    }

    @Override
    public Movie getById(Long id) {
        return movieRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Movie not found"));
    }

    public MovieResponse getMovieWithShowtimes(Long id) {
        Movie movie = movieRepository.findByIdWithShowtimes(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found"));
        return toMovieResponse(movie);
    }

    private MovieResponse toMovieResponse(Movie movie) {
        MovieResponse response = new MovieResponse();
        response.setId(movie.getId());
        response.setApiId(movie.getApiId());
        response.setTitle(movie.getTitle());
        response.setGenre(movie.getGenre());
        response.setDurationMins(movie.getDurationMins());
        response.setLanguage(movie.getLanguage());
        response.setRating(movie.getRating());
        response.setDescription(movie.getDescription());
        response.setPosterUrl(movie.getPosterUrl());
        response.setCreatedAt(movie.getCreatedAt());
        response.setUpdatedAt(movie.getUpdatedAt());
        
        if (movie.getShowtimes() != null) {
            List<ShowtimeResponse> showtimeResponses = movie.getShowtimes().stream()
                    .map(this::toShowtimeResponse)
                    .collect(Collectors.toList());
            response.setShowtimes(showtimeResponses);
        }
        
        return response;
    }

    private ShowtimeResponse toShowtimeResponse(com.ticketBooking.entities.Showtime showtime) {
        ShowtimeResponse response = new ShowtimeResponse();
        response.setId(showtime.getId());
        response.setMovieTitle(showtime.getMovie().getTitle());
        response.setTheatreId(showtime.getTheatre().getId());
        response.setTheatreName(showtime.getTheatre().getName());
        response.setTheatreCity(showtime.getTheatre().getCity());
        response.setStartTime(showtime.getStartTime());
        response.setPriceInr(showtime.getPriceInr());
        response.setCreatedAt(showtime.getCreatedAt());
        response.setUpdatedAt(showtime.getUpdatedAt());
        return response;
    }

    @Override
    public Movie save(Movie movie) {
        return movieRepository.save(movie);
    }

    @Override
    public void delete(Long id) {
        movieRepository.deleteById(id);
    }
}
