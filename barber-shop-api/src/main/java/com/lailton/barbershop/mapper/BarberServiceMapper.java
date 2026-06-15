package com.lailton.barbershop.mapper;

import com.lailton.barbershop.dto.BarberServiceRequest;
import com.lailton.barbershop.dto.BarberServiceResponse;
import com.lailton.barbershop.entity.BarberService;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface BarberServiceMapper {

    @Mapping(target = "id", ignore = true)
    BarberService toEntity(BarberServiceRequest request);

    BarberServiceResponse toResponse(BarberService barberService);

    @Mapping(target = "id", ignore = true)
    void updateEntity(BarberServiceRequest request, @MappingTarget BarberService barberService);
}
