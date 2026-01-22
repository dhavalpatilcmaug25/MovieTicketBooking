package com.ticketBooking.entities;

import jakarta.persistence.*;
import lombok.*;
import com.ticketBooking.enums.SeatStatus;

@Entity
@Table(
    name = "booking_seats",
    uniqueConstraints = @UniqueConstraint(columnNames = {"showtime_id", "seat_id"})
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(callSuper = true)
public class BookingSeat extends BaseEntity {

    @ManyToOne
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @ManyToOne
    @JoinColumn(name = "showtime_id", nullable = false)
    private Showtime showtime;

    @ManyToOne
    @JoinColumn(name = "seat_id", nullable = false)
    private Seat seat;

    @Enumerated(EnumType.STRING)
    @Column(name = "seat_status", nullable = false)
    private SeatStatus seatStatus; 
}
