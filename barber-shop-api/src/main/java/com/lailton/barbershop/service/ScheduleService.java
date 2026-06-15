package com.lailton.barbershop.service;

import com.lailton.barbershop.dto.ScheduleRequest;
import com.lailton.barbershop.dto.ScheduleResponse;
import com.lailton.barbershop.entity.BarberService;
import com.lailton.barbershop.entity.Client;
import com.lailton.barbershop.entity.Schedule;
import com.lailton.barbershop.entity.ScheduleStatus;
import com.lailton.barbershop.exception.BusinessException;
import com.lailton.barbershop.exception.ResourceNotFoundException;
import com.lailton.barbershop.mapper.ScheduleMapper;
import com.lailton.barbershop.repository.ScheduleRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    private final ScheduleRepository scheduleRepository;
    private final ClientService clientService;
    private final BarberServiceService barberServiceService;
    private final ScheduleMapper scheduleMapper;

    @Transactional
    public ScheduleResponse create(ScheduleRequest request) {
        validateScheduledAt(request.scheduledAt());

        Client client = clientService.getEntityById(request.clientId());
        BarberService barberService = barberServiceService.getEntityById(request.barberServiceId());
        if (Boolean.FALSE.equals(barberService.getActive())) {
            throw new BusinessException("Servico inativo nao pode ser agendado");
        }

        Schedule schedule = Schedule.builder()
                .client(client)
                .barberService(barberService)
                .scheduledAt(request.scheduledAt())
                .status(ScheduleStatus.SCHEDULED)
                .notes(request.notes())
                .build();

        return scheduleMapper.toResponse(scheduleRepository.save(schedule));
    }

    @Transactional(readOnly = true)
    public List<ScheduleResponse> findAll() {
        return scheduleRepository.findAll()
                .stream()
                .map(scheduleMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ScheduleResponse findById(Long id) {
        return scheduleMapper.toResponse(getEntityById(id));
    }

    @Transactional(readOnly = true)
    public List<ScheduleResponse> findByClient(Long clientId) {
        clientService.getEntityById(clientId);
        return scheduleRepository.findByClientId(clientId)
                .stream()
                .map(scheduleMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ScheduleResponse> findByDate(LocalDate date) {
        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();
        return scheduleRepository.findByScheduledAtBetween(start, end)
                .stream()
                .map(scheduleMapper::toResponse)
                .toList();
    }

    @Transactional
    public ScheduleResponse complete(Long id) {
        Schedule schedule = getEntityById(id);
        if (schedule.getStatus() == ScheduleStatus.CANCELED) {
            throw new BusinessException("Agendamento cancelado nao pode ser concluido");
        }
        schedule.setStatus(ScheduleStatus.COMPLETED);
        return scheduleMapper.toResponse(scheduleRepository.save(schedule));
    }

    @Transactional
    public ScheduleResponse cancel(Long id) {
        Schedule schedule = getEntityById(id);
        if (schedule.getStatus() == ScheduleStatus.COMPLETED) {
            throw new BusinessException("Agendamento concluido nao pode ser cancelado");
        }
        schedule.setStatus(ScheduleStatus.CANCELED);
        return scheduleMapper.toResponse(scheduleRepository.save(schedule));
    }

    @Transactional
    public void delete(Long id) {
        Schedule schedule = getEntityById(id);
        scheduleRepository.delete(schedule);
    }

    @Transactional(readOnly = true)
    public Schedule getEntityById(Long id) {
        return scheduleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Agendamento nao encontrado"));
    }

    private void validateScheduledAt(LocalDateTime scheduledAt) {
        if (!scheduledAt.isAfter(LocalDateTime.now())) {
            throw new BusinessException("Nao e permitido agendar em data ou hora passada");
        }
        if (scheduleRepository.existsByScheduledAt(scheduledAt)) {
            throw new BusinessException("Ja existe agendamento para este horario");
        }
    }
}
