package com.neuralfilter.service;

import com.neuralfilter.functional.Filtro;
import com.neuralfilter.model.FiltroRequest;
import com.neuralfilter.model.FiltroResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Serviço responsável pela lógica de negócio da filtragem neural.
 * Implementa os diferentes tipos de filtros usando interfaces funcionais e lambdas.
 */
@Service
public class FiltroService {
    
    /**
     * Processa a requisição de filtragem aplicando o filtro apropriado.
     * 
     * @param request Requisição contendo os números e o tipo de filtro
     * @return Resposta com os números filtrados e metadados
     */
    public FiltroResponse processar(FiltroRequest request) {
        List<Integer> numeros = request.getNumeros();
        String tipoFiltro = request.getTipoFiltro().toLowerCase();
        
        Filtro filtro = obterFiltro(tipoFiltro);
        String descricao = obterDescricaoFiltro(tipoFiltro);
        
        if (filtro == null) {
            return FiltroResponse.builder()
                    .sucesso(false)
                    .mensagem("Tipo de filtro inválido. Use: par, impar, multiplo3 ou maior10")
                    .build();
        }
        
        List<Integer> resultado = aplicarFiltro(numeros, filtro);
        
        return FiltroResponse.builder()
                .numerosOriginais(numeros)
                .numerosFiltrados(resultado)
                .tipoFiltro(tipoFiltro)
                .descricaoFiltro(descricao)
                .totalOriginal(numeros.size())
                .totalFiltrado(resultado.size())
                .sucesso(true)
                .mensagem("Filtragem realizada com sucesso")
                .build();
    }
    
    /**
     * Retorna a implementação do filtro baseado no tipo solicitado.
     * Utiliza expressões lambda para criar filtros específicos.
     * 
     * @param tipo Tipo do filtro (par, impar, multiplo3, maior10)
     * @return Interface funcional Filtro implementada via lambda
     */
    private Filtro obterFiltro(String tipo) {
        return switch (tipo) {
            case "par" -> n -> n % 2 == 0;
            case "impar" -> n -> n % 2 != 0;
            case "multiplo3" -> n -> n % 3 == 0;
            case "maior10" -> n -> n > 10;
            default -> null;
        };
    }
    
    /**
     * Retorna descrição legível do filtro aplicado.
     * 
     * @param tipo Tipo do filtro
     * @return Descrição textual do filtro
     */
    private String obterDescricaoFiltro(String tipo) {
        return switch (tipo) {
            case "par" -> "Números Pares (divisíveis por 2)";
            case "impar" -> "Números Ímpares (não divisíveis por 2)";
            case "multiplo3" -> "Múltiplos de 3";
            case "maior10" -> "Números maiores que 10";
            default -> "Filtro desconhecido";
        };
    }
    
    /**
     * Aplica o filtro na lista de números usando Streams API.
     * 
     * @param numeros Lista de números a serem filtrados
     * @param filtro Interface funcional com o critério de filtragem
     * @return Lista filtrada
     */
    private List<Integer> aplicarFiltro(List<Integer> numeros, Filtro filtro) {
        return numeros.stream()
                .filter(filtro::aplicar)
                .collect(Collectors.toList());
    }
}