package com.ticketBooking.service;

import com.ticketBooking.dto.MovieResponse;
import com.ticketBooking.entities.Movie;
import java.util.List;

public interface MovieService {
    List<Movie> getAll();
    Movie getById(Long id);
    MovieResponse getMovieWithShowtimes(Long id);
    Movie save(Movie movie);
    void delete(Long id);
}
