package com.lailton.barbershop.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI barberShopOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Barber Shop API")
                        .description("API REST para gerenciamento de clientes, serviços e agendamentos de barbearia.")
                        .version("1.0.0"));
    }
}
