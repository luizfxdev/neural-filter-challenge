package com.neuralfilter.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Modelo de resposta para o endpoint de filtragem.
 * Contém o resultado da filtragem e informações sobre a operação.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FiltroResponse {
    
    private List<Integer> numerosOriginais;
    private List<Integer> numerosFiltrados;
    private String tipoFiltro;
    private String descricaoFiltro;
    private int totalOriginal;
    private int totalFiltrado;
    private boolean sucesso;
    private String mensagem;
}