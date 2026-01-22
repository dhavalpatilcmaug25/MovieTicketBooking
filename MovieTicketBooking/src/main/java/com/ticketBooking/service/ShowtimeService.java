package com.ticketBooking.service;

import com.ticketBooking.dto.ShowtimeRequest;
import com.ticketBooking.dto.ShowtimeResponse;
import java.util.List;

public interface ShowtimeService {
    List<ShowtimeResponse> getAllShowtimes();
    ShowtimeResponse getShowtimeById(Long id);
    ShowtimeResponse createShowtime(ShowtimeRequest dto);
    ShowtimeResponse updateShowtime(Long id, ShowtimeRequest dto);
    void deleteShowtime(Long id);
}
