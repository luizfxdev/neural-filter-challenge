package com.neuralfilter.model;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Modelo de requisição para o endpoint de filtragem.
 * Contém os dados brutos e o tipo de filtro a ser aplicado.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FiltroRequest {
    
    @NotEmpty(message = "A lista de números não pode estar vazia")
    private List<Integer> numeros;
    
    @NotNull(message = "O tipo de filtro deve ser informado")
    private String tipoFiltro;
}