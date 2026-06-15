package com.lailton.barbershop.service;

import com.lailton.barbershop.dto.BarberServiceRequest;
import com.lailton.barbershop.dto.BarberServiceResponse;
import com.lailton.barbershop.entity.BarberService;
import com.lailton.barbershop.exception.ResourceNotFoundException;
import com.lailton.barbershop.mapper.BarberServiceMapper;
import com.lailton.barbershop.repository.BarberServiceRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class BarberServiceService {

    private final BarberServiceRepository barberServiceRepository;
    private final BarberServiceMapper barberServiceMapper;

    @Transactional
    public BarberServiceResponse create(BarberServiceRequest request) {
        BarberService barberService = barberServiceMapper.toEntity(request);
        if (barberService.getActive() == null) {
            barberService.setActive(true);
        }
        return barberServiceMapper.toResponse(barberServiceRepository.save(barberService));
    }

    @Transactional(readOnly = true)
    public List<BarberServiceResponse> findAll() {
        return barberServiceRepository.findAll()
                .stream()
                .map(barberServiceMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public BarberServiceResponse findById(Long id) {
        return barberServiceMapper.toResponse(getEntityById(id));
    }

    @Transactional
    public BarberServiceResponse update(Long id, BarberServiceRequest request) {
        BarberService barberService = getEntityById(id);
        barberServiceMapper.updateEntity(request, barberService);
        if (barberService.getActive() == null) {
            barberService.setActive(true);
        }
        return barberServiceMapper.toResponse(barberServiceRepository.save(barberService));
    }

    @Transactional
    public BarberServiceResponse activate(Long id) {
        BarberService barberService = getEntityById(id);
        barberService.setActive(true);
        return barberServiceMapper.toResponse(barberServiceRepository.save(barberService));
    }

    @Transactional
    public BarberServiceResponse deactivate(Long id) {
        BarberService barberService = getEntityById(id);
        barberService.setActive(false);
        return barberServiceMapper.toResponse(barberServiceRepository.save(barberService));
    }

    @Transactional
    public void delete(Long id) {
        BarberService barberService = getEntityById(id);
        barberServiceRepository.delete(barberService);
    }

    @Transactional(readOnly = true)
    public BarberService getEntityById(Long id) {
        return barberServiceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Servico nao encontrado"));
    }
}
