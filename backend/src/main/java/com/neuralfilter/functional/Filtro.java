package com.neuralfilter.functional;

/**
 * Interface funcional para aplicar filtros em números inteiros.
 * Esta interface representa o núcleo de filtragem da rede neural artificial.
 */
@FunctionalInterface
public interface Filtro {
    
    /**
     * Aplica o critério de filtragem em um número.
     * 
     * @param numero O número a ser avaliado
     * @return true se o número passa pelo filtro, false caso contrário
     */
    boolean aplicar(int numero);
}