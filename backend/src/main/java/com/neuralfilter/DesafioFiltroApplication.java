package com.neuralfilter;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
/**
 * Classe principal da aplicação Neural Filter Challenge.
 * Sistema de filtragem inteligente para redes neurais artificiais.
 *
 * @author Luiz Felipe de Oliveira
 * @version 1.0.0
 */
@SpringBootApplication
public class DesafioFiltroApplication {
    public static void main(String[] args) {
        SpringApplication.run(DesafioFiltroApplication.class, args);
        System.out.println("\n╔════════════════════════════════════════════════╗");
        System.out.println("║ 🧠 Neural Filter Challenge - ONLINE 🧠 ║");
        System.out.println("║ Backend: http://localhost:8080 ║");
        System.out.println("║ Frontend: http://localhost:5173 ║");
        System.out.println("╚════════════════════════════════════════════════╝\n");
    }
}