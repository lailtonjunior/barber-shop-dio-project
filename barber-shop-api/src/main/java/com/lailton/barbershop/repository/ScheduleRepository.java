package com.lailton.barbershop.repository;

import com.lailton.barbershop.entity.Schedule;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ScheduleRepository extends JpaRepository<Schedule, Long> {

    List<Schedule> findByClientId(Long clientId);

    Optional<Schedule> findByScheduledAt(LocalDateTime scheduledAt);

    boolean existsByScheduledAt(LocalDateTime scheduledAt);

    List<Schedule> findByScheduledAtBetween(LocalDateTime start, LocalDateTime end);
}
