package com.ticketBooking.dto;

import com.ticketBooking.enums.UserEnum;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String message;
    private Long userId;
    private String name;
    private String email;
    private UserEnum role;
    private String token;  
    
   
    public AuthResponse(String message, Long userId, String name, String email, UserEnum role) {
        this.message = message;
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.role = role;
    }
}