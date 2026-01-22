package com.ticketBooking.service;

import com.ticketBooking.dto.TheatreRequest;
import com.ticketBooking.dto.TheatreResponse;
import java.util.List;

public interface TheatreService {
    List<TheatreResponse> getAllTheatres();
    TheatreResponse getTheatreById(Long id);
    TheatreResponse createTheatre(TheatreRequest dto);
    TheatreResponse updateTheatre(Long id, TheatreRequest dto);
    void deleteTheatre(Long id);
}
