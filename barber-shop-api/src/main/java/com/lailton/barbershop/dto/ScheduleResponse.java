package com.lailton.barbershop.dto;

import com.lailton.barbershop.entity.ScheduleStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ScheduleResponse(
        Long id,
        String clientName,
        String serviceName,
        BigDecimal servicePrice,
        LocalDateTime scheduledAt,
        ScheduleStatus status,
        String notes,
        LocalDateTime createdAt
) {
}
