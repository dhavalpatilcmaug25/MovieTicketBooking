package com.ticketBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ticketBooking.customException.ResourceNotFoundException;
import com.ticketBooking.customException.UnauthorizedException;
import com.ticketBooking.dto.ApiResponse;
import com.ticketBooking.dto.AuthRequest;
import com.ticketBooking.dto.AuthResponse;
import com.ticketBooking.dto.UserRequest;
import com.ticketBooking.dto.UserResponse;
import com.ticketBooking.entities.User;
import com.ticketBooking.enums.UserEnum;
import com.ticketBooking.repository.UserRepository;
import com.ticketBooking.security.JwtUtils;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(user -> modelMapper.map(user, UserResponse.class))
                .collect(Collectors.toList());
    }

    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return modelMapper.map(user, UserResponse.class);
    }

    @Override
    public UserResponse createUser(UserRequest dto) {
        User user = new User();
        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setRole(dto.getRole() != null ? dto.getRole() : UserEnum.USER);

        // ✅ Encrypt password before saving
        user.setPasswordHash(passwordEncoder.encode(dto.getPassword()));

        User saved = userRepository.save(user);
        return modelMapper.map(saved, UserResponse.class);
    }

    @Override
    public UserResponse updateUser(Long id, UserRequest dto) {
        User existing = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        existing.setName(dto.getName());
        existing.setEmail(dto.getEmail());
        existing.setRole(dto.getRole());

        // ✅ Update password only if provided
        if (dto.getPassword() != null && !dto.getPassword().isEmpty()) {
            existing.setPasswordHash(passwordEncoder.encode(dto.getPassword()));
        }

        User updated = userRepository.save(existing);
        return modelMapper.map(updated, UserResponse.class);
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    
    @Override
    public AuthResponse login(AuthRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password");
        }

        // Generate JWT token using JwtUtils
        String token = null;
		try {
			token = jwtUtils.generateToken(user);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

        // Create AuthResponse with all required fields
        AuthResponse response = new AuthResponse();
        response.setMessage("Login Successful!");
        response.setUserId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setToken(token);  // Set the JWT token

        return response;
    }
    
    @Override
	public ApiResponse encryptPassword(Long id) {
		//get user details by id
		User user=userRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Invalid User ID !!!"));
		//user - persistent
		user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
		return new ApiResponse("Password encrypted", "Success");
	}
}
