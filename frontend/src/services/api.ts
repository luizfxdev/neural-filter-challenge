import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/filtro';

export interface FiltroRequest {
  numeros: number[];
  tipoFiltro: string;
}

export interface FiltroResponse {
  numerosOriginais: number[];
  numerosFiltrados: number[];
  tipoFiltro: string;
  descricaoFiltro: string;
  totalOriginal: number;
  totalFiltrado: number;
  sucesso: boolean;
  mensagem: string;
}

class ApiService {
  async processar(request: FiltroRequest): Promise<FiltroResponse> {
    try {
      const response = await axios.post<FiltroResponse>(
        `${API_BASE_URL}/processar`,
        request
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      }
      throw new Error('Erro ao conectar com o servidor');
    }
  }

  async checkHealth(): Promise<boolean> {
    try {
      await axios.get(`${API_BASE_URL}/health`);
      return true;
    } catch {
      return false;
    }
  }
}

export const apiService = new ApiService();