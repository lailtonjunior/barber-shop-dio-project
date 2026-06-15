package com.lailton.barbershop.controller;

import com.lailton.barbershop.dto.ScheduleRequest;
import com.lailton.barbershop.dto.ScheduleResponse;
import com.lailton.barbershop.service.ScheduleService;
import jakarta.validation.Valid;
import java.net.URI;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/schedules")
@RequiredArgsConstructor
public class ScheduleController {

    private final ScheduleService scheduleService;

    @PostMapping
    public ResponseEntity<ScheduleResponse> create(@RequestBody @Valid ScheduleRequest request) {
        ScheduleResponse response = scheduleService.create(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(response.id())
                .toUri();
        return ResponseEntity.created(location).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ScheduleResponse>> findAll() {
        return ResponseEntity.ok(scheduleService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ScheduleResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(scheduleService.findById(id));
    }

    @GetMapping("/by-client/{clientId}")
    public ResponseEntity<List<ScheduleResponse>> findByClient(@PathVariable Long clientId) {
        return ResponseEntity.ok(scheduleService.findByClient(clientId));
    }

    @GetMapping("/by-date")
    public ResponseEntity<List<ScheduleResponse>> findByDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return ResponseEntity.ok(scheduleService.findByDate(date));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<ScheduleResponse> complete(@PathVariable Long id) {
        return ResponseEntity.ok(scheduleService.complete(id));
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<ScheduleResponse> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(scheduleService.cancel(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        scheduleService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
