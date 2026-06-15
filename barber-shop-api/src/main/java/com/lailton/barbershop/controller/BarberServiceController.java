package com.lailton.barbershop.controller;

import com.lailton.barbershop.dto.BarberServiceRequest;
import com.lailton.barbershop.dto.BarberServiceResponse;
import com.lailton.barbershop.service.BarberServiceService;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/services")
@RequiredArgsConstructor
public class BarberServiceController {

    private final BarberServiceService barberServiceService;

    @PostMapping
    public ResponseEntity<BarberServiceResponse> create(@RequestBody @Valid BarberServiceRequest request) {
        BarberServiceResponse response = barberServiceService.create(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(response.id())
                .toUri();
        return ResponseEntity.created(location).body(response);
    }

    @GetMapping
    public ResponseEntity<List<BarberServiceResponse>> findAll() {
        return ResponseEntity.ok(barberServiceService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BarberServiceResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(barberServiceService.findById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BarberServiceResponse> update(
            @PathVariable Long id,
            @RequestBody @Valid BarberServiceRequest request
    ) {
        return ResponseEntity.ok(barberServiceService.update(id, request));
    }

    @PatchMapping("/{id}/activate")
    public ResponseEntity<BarberServiceResponse> activate(@PathVariable Long id) {
        return ResponseEntity.ok(barberServiceService.activate(id));
    }

    @PatchMapping("/{id}/deactivate")
    public ResponseEntity<BarberServiceResponse> deactivate(@PathVariable Long id) {
        return ResponseEntity.ok(barberServiceService.deactivate(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        barberServiceService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
