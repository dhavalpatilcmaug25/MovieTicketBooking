package com.ticketBooking.entities;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@Entity
@Table(name = "movies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(callSuper = true)
public class Movie extends BaseEntity {

    @JsonProperty("api_id")
    private String apiId;
    
    private String title;
    private String genre;
    
    @JsonProperty("duration_mins")
    private Integer durationMins;
    
    private String language;
    private String rating;

    @Column(columnDefinition = "TEXT")
    private String description;

    @JsonProperty("poster_url")
    private String posterUrl;

    @OneToMany(mappedBy = "movie", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Showtime> showtimes;
}
