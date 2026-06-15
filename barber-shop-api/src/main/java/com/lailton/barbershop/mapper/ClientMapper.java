package com.lailton.barbershop.mapper;

import com.lailton.barbershop.dto.ClientRequest;
import com.lailton.barbershop.dto.ClientResponse;
import com.lailton.barbershop.entity.Client;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface ClientMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    Client toEntity(ClientRequest request);

    ClientResponse toResponse(Client client);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    void updateEntity(ClientRequest request, @MappingTarget Client client);
}
