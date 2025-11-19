package com.neuralfilter.controller;

import com.neuralfilter.model.FiltroRequest;
import com.neuralfilter.model.FiltroResponse;
import com.neuralfilter.service.FiltroService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Controlador REST para endpoints de filtragem neural.
 * Expõe a API para processamento de dados com filtros inteligentes.
 */
@RestController
@RequestMapping("/api/filtro")
@CrossOrigin(origins = "http://localhost:5173")
public class FiltroController {
    
    private final FiltroService filtroService;
    
    @Autowired
    public FiltroController(FiltroService filtroService) {
        this.filtroService = filtroService;
    }
    
    /**
     * Endpoint para processar filtragem de números.
     * 
     * @param request Dados da requisição (números e tipo de filtro)
     * @return Resposta com números filtrados
     */
    @PostMapping("/processar")
    public ResponseEntity<FiltroResponse> processar(@Valid @RequestBody FiltroRequest request) {
        try {
            FiltroResponse response = filtroService.processar(request);
            
            if (!response.isSucesso()) {
                return ResponseEntity
                        .badRequest()
                        .body(response);
            }
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            FiltroResponse errorResponse = FiltroResponse.builder()
                    .sucesso(false)
                    .mensagem("Erro ao processar filtragem: " + e.getMessage())
                    .build();
            
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(errorResponse);
        }
    }
    
    /**
     * Endpoint de health check.
     * 
     * @return Status da API
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Neural Filter API está online!");
    }
}