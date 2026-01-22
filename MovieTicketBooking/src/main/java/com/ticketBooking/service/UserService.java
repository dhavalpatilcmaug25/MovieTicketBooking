package com.ticketBooking.service;

import com.ticketBooking.dto.ApiResponse;
import com.ticketBooking.dto.AuthRequest;
import com.ticketBooking.dto.AuthResponse;
import com.ticketBooking.dto.UserRequest;
import com.ticketBooking.dto.UserResponse;
import java.util.List;

public interface UserService {
    List<UserResponse> getAllUsers();
    UserResponse getUserById(Long id);
    UserResponse createUser(UserRequest dto);
    UserResponse updateUser(Long id, UserRequest dto);
    void deleteUser(Long id);
    
    AuthResponse login(AuthRequest request);
    
    ApiResponse encryptPassword(Long id);
}
