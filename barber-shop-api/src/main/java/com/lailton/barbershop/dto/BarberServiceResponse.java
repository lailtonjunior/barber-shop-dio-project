package com.lailton.barbershop.dto;

import java.math.BigDecimal;

public record BarberServiceResponse(
        Long id,
        String name,
        String description,
        BigDecimal price,
        Integer durationMinutes,
        Boolean active
) {
}
