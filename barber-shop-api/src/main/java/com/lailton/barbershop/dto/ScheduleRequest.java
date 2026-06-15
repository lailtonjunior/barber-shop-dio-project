package com.lailton.barbershop.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public record ScheduleRequest(
        @NotNull(message = "Cliente e obrigatorio")
        Long clientId,

        @NotNull(message = "Servico e obrigatorio")
        Long barberServiceId,

        @NotNull(message = "Data e hora do agendamento sao obrigatorias")
        @Future(message = "Data e hora do agendamento devem estar no futuro")
        LocalDateTime scheduledAt,

        @Size(max = 500, message = "Observacoes devem ter no maximo 500 caracteres")
        String notes
) {
}
