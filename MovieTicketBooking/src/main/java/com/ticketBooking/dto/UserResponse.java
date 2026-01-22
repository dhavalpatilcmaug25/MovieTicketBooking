package com.ticketBooking.dto;

import lombok.*;
import com.ticketBooking.enums.UserEnum;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private UserEnum role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
