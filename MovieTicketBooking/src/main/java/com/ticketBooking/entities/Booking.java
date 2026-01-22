package com.ticketBooking.entities;

import jakarta.persistence.*;
import lombok.*;

import com.ticketBooking.enums.BookingStatus;


@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
public class Booking extends BaseEntity{

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "showtime_id")
    private Showtime showtime;

    private Long totalAmountInr;

    @Enumerated(EnumType.STRING)
    private BookingStatus booking;
}
