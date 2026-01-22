package com.ticketBooking.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "theatres")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(callSuper = true)
public class Theatre extends BaseEntity {

    private String name;
    private String city;
}
