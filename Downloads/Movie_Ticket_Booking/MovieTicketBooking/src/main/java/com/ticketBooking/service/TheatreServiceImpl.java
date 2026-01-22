package com.ticketBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ticketBooking.customException.ApiException;
import com.ticketBooking.customException.ResourceNotFoundException;
import com.ticketBooking.dto.TheatreRequest;
import com.ticketBooking.dto.TheatreResponse;
import com.ticketBooking.entities.Theatre;
import com.ticketBooking.repository.TheatreRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class TheatreServiceImpl implements TheatreService {

    private final TheatreRepository theatreRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<TheatreResponse> getAllTheatres() {
        return theatreRepository.findAll()
                .stream()
                .map(theatre -> modelMapper.map(theatre, TheatreResponse.class))
                .collect(Collectors.toList());
    }

    @Override
    public TheatreResponse getTheatreById(Long id) {
        Theatre theatre = theatreRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Theatre not found"));
        return modelMapper.map(theatre, TheatreResponse.class);
    }

    @Override
    public TheatreResponse createTheatre(TheatreRequest dto) {
    	 try {
    	        Theatre theatre = modelMapper.map(dto, Theatre.class);
    	        Theatre saved = theatreRepository.save(theatre);
    	        return modelMapper.map(saved, TheatreResponse.class);
    	    } catch (Exception e) {
    	        throw new ApiException("Failed to create theatre: " + e.getMessage());
    	    }
    }

    @Override
    public TheatreResponse updateTheatre(Long id, TheatreRequest dto) {
        Theatre existing = theatreRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Theatre not found"));

        // Update existing fields
        modelMapper.map(dto, existing);
        Theatre updated = theatreRepository.save(existing);

        return modelMapper.map(updated, TheatreResponse.class);
    }

    @Override
    public void deleteTheatre(Long id) {
        theatreRepository.deleteById(id);
    }
}
