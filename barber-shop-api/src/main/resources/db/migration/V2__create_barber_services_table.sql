CREATE TABLE barber_services (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    description VARCHAR(500),
    price NUMERIC(10, 2) NOT NULL,
    duration_minutes INTEGER NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT chk_barber_services_price_positive CHECK (price > 0),
    CONSTRAINT chk_barber_services_duration_positive CHECK (duration_minutes > 0)
);
