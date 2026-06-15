package com.lailton.barbershop.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record BarberServiceRequest(
        @NotBlank(message = "Nome e obrigatorio")
        @Size(max = 120, message = "Nome deve ter no maximo 120 caracteres")
        String name,

        @Size(max = 500, message = "Descricao deve ter no maximo 500 caracteres")
        String description,

        @NotNull(message = "Preco e obrigatorio")
        @DecimalMin(value = "0.01", message = "Preco deve ser maior que zero")
        BigDecimal price,

        @NotNull(message = "Duracao e obrigatoria")
        @Positive(message = "Duracao deve ser maior que zero")
        Integer durationMinutes,

        Boolean active
) {
}
