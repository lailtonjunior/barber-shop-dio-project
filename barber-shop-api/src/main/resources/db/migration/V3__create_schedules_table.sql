CREATE TABLE schedules (
    id BIGSERIAL PRIMARY KEY,
    client_id BIGINT NOT NULL,
    barber_service_id BIGINT NOT NULL,
    scheduled_at TIMESTAMP NOT NULL,
    status VARCHAR(20) NOT NULL,
    notes VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_schedules_clients FOREIGN KEY (client_id) REFERENCES clients (id),
    CONSTRAINT fk_schedules_barber_services FOREIGN KEY (barber_service_id) REFERENCES barber_services (id),
    CONSTRAINT uk_schedules_scheduled_at UNIQUE (scheduled_at),
    CONSTRAINT chk_schedules_status CHECK (status IN ('SCHEDULED', 'COMPLETED', 'CANCELED'))
);
