package com.lailton.barbershop.service;

import com.lailton.barbershop.dto.ClientRequest;
import com.lailton.barbershop.dto.ClientResponse;
import com.lailton.barbershop.entity.Client;
import com.lailton.barbershop.exception.BusinessException;
import com.lailton.barbershop.exception.ResourceNotFoundException;
import com.lailton.barbershop.mapper.ClientMapper;
import com.lailton.barbershop.repository.ClientRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository clientRepository;
    private final ClientMapper clientMapper;

    @Transactional
    public ClientResponse create(ClientRequest request) {
        validateEmailIsUnique(request.email());
        Client client = clientMapper.toEntity(request);
        return clientMapper.toResponse(clientRepository.save(client));
    }

    @Transactional(readOnly = true)
    public List<ClientResponse> findAll() {
        return clientRepository.findAll()
                .stream()
                .map(clientMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ClientResponse findById(Long id) {
        return clientMapper.toResponse(getEntityById(id));
    }

    @Transactional
    public ClientResponse update(Long id, ClientRequest request) {
        Client client = getEntityById(id);
        if (clientRepository.existsByEmailAndIdNot(request.email(), id)) {
            throw new BusinessException("Ja existe cliente cadastrado com este email");
        }
        clientMapper.updateEntity(request, client);
        return clientMapper.toResponse(clientRepository.save(client));
    }

    @Transactional
    public void delete(Long id) {
        Client client = getEntityById(id);
        clientRepository.delete(client);
    }

    @Transactional(readOnly = true)
    public Client getEntityById(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente nao encontrado"));
    }

    private void validateEmailIsUnique(String email) {
        if (clientRepository.existsByEmail(email)) {
            throw new BusinessException("Ja existe cliente cadastrado com este email");
        }
    }
}
