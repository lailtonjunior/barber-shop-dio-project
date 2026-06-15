package com.lailton.barbershop.mapper;

import com.lailton.barbershop.dto.ScheduleResponse;
import com.lailton.barbershop.entity.Schedule;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ScheduleMapper {

    @Mapping(target = "clientName", source = "client.name")
    @Mapping(target = "serviceName", source = "barberService.name")
    @Mapping(target = "servicePrice", source = "barberService.price")
    ScheduleResponse toResponse(Schedule schedule);
}
