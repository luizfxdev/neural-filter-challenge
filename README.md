# 🧠 Neural Filter Challenge

![Java](https://img.shields.io/badge/Java-17+-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 📋 Descrição do Desafio

### Contexto

Num futuro próximo, onde humanos e máquinas coexistem em ambientes de alta tecnologia, equipes de engenheiros precisam construir sistemas de filtragem inteligente para grandes fluxos de dados, usando algoritmos otimizados. Você acaba de ingressar numa equipe de desenvolvimento que projeta o núcleo de filtragem de uma rede neural artificial utilizada em drones urbanos. 

Seu desafio é criar um módulo capaz de selecionar rapidamente informações importantes entre dados brutos, explorando os recursos das **Interfaces Funcionais** e **expressões Lambda** em Java. O sucesso da missão depende da sua capacidade de aplicar diferentes critérios de filtragem de maneira eficiente, ajudando na tomada de decisões autônomas por inteligências artificiais de última geração.

### Desafio Proposto

Crie um programa em Java que, dada uma lista de números inteiros, utilize uma interface funcional para aplicar diferentes filtros sobre essa lista através de expressões lambda. O usuário poderá escolher o tipo de filtro e ver a saída conforme o filtro aplicado.

### Especificação

- Defina uma interface funcional chamada `Filtro`
- Implemente o método principal para ler uma lista de números inteiros da entrada
- Permita ao usuário escolher um dos filtros: números pares, ímpares, múltiplos de 3 ou maiores que 10
- Use expressões lambda para implementar os filtros
- Exiba a lista filtrada como saída

### Entrada

- Uma linha contendo números inteiros separados por espaço ou vírgula
- Uma seleção indicando o filtro desejado: `par`, `impar`, `multiplo3`, `maior10`

### Saída

- Lista dos números filtrados, separados por vírgula
- Validação completa do processamento
- Resultado final destacado

### Exemplo

**Entrada:** `2, 3, 4, 5, 6, 15, 20`  
**Filtro:** `par`  
**Saída:** `[2, 4, 6, 20]`

---

## 🎯 Aplicação em Projetos Reais

Este desafio demonstra conceitos fundamentais que são amplamente utilizados em projetos profissionais:

### 1. **Processamento de Dados em Tempo Real**
- Sistemas de monitoramento de sensores IoT
- Análise de logs e métricas de aplicações
- Processamento de streams de dados financeiros

### 2. **Sistemas de Recomendação**
- Filtragem de produtos baseada em critérios múltiplos
- Sistemas de matching em aplicações de relacionamento
- Recomendações personalizadas em e-commerce

### 3. **Business Intelligence**
- Dashboards analíticos com filtros dinâmicos
- Relatórios customizados por departamento
- Análise de KPIs com múltiplos critérios

### 4. **APIs de Microserviços**
- Endpoints de busca com filtros configuráveis
- Pipelines de transformação de dados
- Validação e sanitização de inputs

### 5. **Machine Learning Preprocessing**
- Feature engineering e seleção de características
- Limpeza e normalização de datasets
- Filtragem de outliers e dados anômalos

---

## 🔧 Tecnologias Utilizadas

### Backend
- **Java 17+**: Linguagem base com suporte a interfaces funcionais
- **Spring Boot 3.2.0**: Framework para criação de APIs REST
- **Maven**: Gerenciamento de dependências
- **Lombok**: Redução de boilerplate code

### Frontend
- **React 18.2**: Biblioteca para interfaces interativas
- **TypeScript 5.2**: Superset tipado do JavaScript
- **Vite 5.0**: Build tool ultra-rápido
- **Tailwind CSS 3.3**: Framework CSS utility-first
- **Axios**: Cliente HTTP para comunicação com API

---

## 📦 Estrutura do Projeto

```
neural-filter-challenge/
│
├── backend/                          # Spring Boot Application
│   ├── src/main/java/com/neuralfilter/
│   │   ├── DesafioFiltroApplication.java
│   │   ├── controller/
│   │   │   └── FiltroController.java      # REST endpoints
│   │   ├── service/
│   │   │   └── FiltroService.java         # Lógica de negócio
│   │   ├── model/
│   │   │   ├── FiltroRequest.java         # DTO de entrada
│   │   │   └── FiltroResponse.java        # DTO de saída
│   │   └── functional/
│   │       └── Filtro.java                # Interface funcional
│   └── pom.xml
│
├── frontend/                         # React + Vite Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterChallenge.tsx        # Componente principal
│   │   │   ├── AnimatedButton.tsx         # Botão animado
│   │   │   └── AudioControl.tsx           # Controle de áudio
│   │   ├── services/
│   │   │   └── api.ts                     # Comunicação com backend
│   │   ├── assets/
│   │   │   ├── background.mp4             # Vídeo de fundo
│   │   │   └── theme.mp3                  # Música tema
│   │   └── App.tsx
│   └── package.json
│
├── start.sh                          # Script de inicialização
├── stop.sh                           # Script de encerramento
└── README.md
```

---

## 🚀 Como Executar

### Pré-requisitos

- **Java 17+** instalado
- **Node.js 18+** e **npm** instalados
- **Maven** (ou use o Maven Wrapper incluído)

### Instalação

#### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd neural-filter-challenge
```

#### 2. Configure o Backend

```bash
cd backend

# Se não tiver o Maven Wrapper, execute:
mvn -N io.takari:maven:wrapper

# Compilar o projeto
./mvnw clean install
```

#### 3. Configure o Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Instalar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Instalar Axios
npm install axios
```

#### 4. Adicione os Assets

Coloque os arquivos na pasta `frontend/src/assets/`:
- `background.mp4` - Vídeo de fundo (dimensões: 3840x2160)
- `theme.mp3` - Música tema

### Execução

#### Opção 1: Script Automático (Recomendado)

```bash
# Dar permissão aos scripts
chmod +x start.sh stop.sh

# Iniciar ambos os servidores
./start.sh

# Para encerrar
./stop.sh
```

#### Opção 2: Manual

**Terminal 1 - Backend:**
```bash
cd backend
./mvnw spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Acessar a Aplicação

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **Health Check**: http://localhost:8080/api/filtro/health

---

## 💡 Função Principal do Desafio

### Interface Funcional - Filtro.java

```java
@FunctionalInterface
public interface Filtro {
    boolean aplicar(int numero);
}
```

### Implementação com Lambda - FiltroService.java

A função principal que resolve o desafio utiliza **Pattern Matching** e **Expressões Lambda**:

```java
private Filtro obterFiltro(String tipo) {
    return switch (tipo) {
        case "par" -> n -> n % 2 == 0;
        case "impar" -> n -> n % 2 != 0;
        case "multiplo3" -> n -> n % 3 == 0;
        case "maior10" -> n -> n > 10;
        default -> null;
    };
}
```

**Por que esta abordagem é poderosa:**

1. **Interfaces Funcionais (@FunctionalInterface)**: Contratos de um único método que podem ser implementados via lambda
2. **Expressões Lambda**: Sintaxe concisa para implementar comportamentos (`n -> n % 2 == 0`)
3. **Switch Expressions**: Pattern matching moderno do Java 17+
4. **Method Reference**: Uso de `filtro::aplicar` ao invés de lambda explícito
5. **Streams API**: Pipeline funcional para processamento de coleções

### Fluxo de Processamento

```java
private List<Integer> aplicarFiltro(List<Integer> numeros, Filtro filtro) {
    return numeros.stream()
            .filter(filtro::aplicar)    // Method reference
            .collect(Collectors.toList());
}
```

**Explicação técnica:**

1. Converte a lista em **Stream** para processamento funcional
2. Aplica o **filtro** (interface funcional) via method reference
3. **Coleta** os resultados em uma nova lista
4. Tudo isso de forma **lazy** e **imutável**

---

## 🏗️ Arquitetura e Design Patterns

### Backend (Clean Architecture)

#### 1. **Separation of Concerns**
- **Controller Layer**: Apenas recebe requisições e retorna respostas
- **Service Layer**: Contém toda a lógica de negócio
- **Model Layer**: DTOs e objetos de domínio
- **Functional Layer**: Interfaces funcionais reutilizáveis

#### 2. **SOLID Principles**

**S - Single Responsibility:**
- Cada classe tem uma única responsabilidade
- `FiltroController` apenas gerencia HTTP
- `FiltroService` apenas processa filtros

**O - Open/Closed:**
- Aberto para extensão via novos filtros
- Fechado para modificação da estrutura base

**L - Liskov Substitution:**
- Qualquer implementação de `Filtro` pode substituir outra

**I - Interface Segregation:**
- `Filtro` é uma interface mínima e específica

**D - Dependency Inversion:**
- Controller depende de abstração (Service)
- Service depende de abstração (Filtro)

#### 3. **Design Patterns Utilizados**

**Strategy Pattern:**
```java
// Interface Strategy
@FunctionalInterface
interface Filtro {
    boolean aplicar(int numero);
}

// Context
class FiltroService {
    private Filtro obterFiltro(String tipo) {
        // Retorna estratégia específica
    }
}
```

**DTO Pattern:**
```java
// Data Transfer Objects
class FiltroRequest { ... }
class FiltroResponse { ... }
```

**Builder Pattern:**
```java
FiltroResponse.builder()
    .numerosFiltrados(resultado)
    .sucesso(true)
    .build();
```

### Frontend (Component-Based Architecture)

#### 1. **Component Composition**
- `App.tsx`: Componente raiz
- `FilterChallenge.tsx`: Lógica principal do desafio
- `AnimatedButton.tsx`: Componente reutilizável
- `AudioControl.tsx`: Controle isolado de áudio

#### 2. **Service Layer**
- `api.ts`: Abstração da comunicação HTTP
- Separação clara entre UI e lógica de rede

#### 3. **State Management**
- React Hooks (`useState`, `useRef`, `useEffect`)
- Estado local por componente
- Fluxo unidirecional de dados

---

## 🎨 Features Implementadas

### Backend
- ✅ API RESTful com Spring Boot
- ✅ Validação de entrada com Bean Validation
- ✅ CORS configurado para desenvolvimento
- ✅ Tratamento de erros centralizado
- ✅ Logging estruturado
- ✅ Health check endpoint

### Frontend
- ✅ Interface futurista e responsiva
- ✅ Vídeo de background em loop
- ✅ Controle de áudio com player customizado
- ✅ Animações suaves em botões e resultados
- ✅ Validação de entrada em tempo real
- ✅ Feedback visual de loading e erros
- ✅ Resultado com efeito de glow animado
- ✅ Design glassmorphism (transparência)

---

## 🧪 Testando a Aplicação

### Exemplos de Entrada

**Teste 1 - Números Pares:**
```
Entrada: 1 2 3 4 5 6 7 8 9 10
Filtro: par
Resultado: [2, 4, 6, 8, 10]
```

**Teste 2 - Múltiplos de 3:**
```
Entrada: 3, 6, 9, 12, 15, 20, 25
Filtro: multiplo3
Resultado: [3, 6, 9, 12, 15]
```

**Teste 3 - Maiores que 10:**
```
Entrada: 5 8 11 15 20 25 30
Filtro: maior10
Resultado: [11, 15, 20, 25, 30]
```

### Testando a API Diretamente

```bash
# Health Check
curl http://localhost:8080/api/filtro/health

# Processar Filtro
curl -X POST http://localhost:8080/api/filtro/processar \
  -H "Content-Type: application/json" \
  -d '{
    "numeros": [2, 3, 4, 5, 6, 15, 20],
    "tipoFiltro": "par"
  }'
```

---

## 📚 Conceitos de Programação Funcional

### 1. Imutabilidade
```java
// Stream operations não modificam a lista original
List<Integer> original = Arrays.asList(1, 2, 3, 4);
List<Integer> filtrado = original.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());
// original permanece inalterado
```

### 2. Higher-Order Functions
```java
// Função que recebe função como parâmetro
private List<Integer> aplicarFiltro(List<Integer> numeros, Filtro filtro) {
    return numeros.stream()
        .filter(filtro::aplicar)
        .collect(Collectors.toList());
}
```

### 3. Lazy Evaluation
```java
// Stream só processa quando necessário (collect)
numeros.stream()
    .filter(filtro::aplicar)  // Lazy: não executa ainda
    .collect(Collectors.toList());  // Eager: executa agora
```

### 4. Function Composition
```java
// Compor múltiplos filtros
Filtro parEMaiorQue10 = n -> n % 2 == 0 && n > 10;
```

---

## 🎓 Aprendizados e Boas Práticas

### Java
- Uso correto de `@FunctionalInterface`
- Pattern matching com switch expressions
- Method references (`::`)
- Streams API e operações intermediárias/terminais
- Validação com Bean Validation

### Spring Boot
- Criação de REST APIs
- Injeção de dependências
- Configuração de CORS
- DTOs para transferência de dados
- ResponseEntity para respostas HTTP

### React + TypeScript
- Tipagem forte com interfaces
- Hooks modernos do React
- Componentização eficiente
- Gerenciamento de estado local
- Comunicação com APIs

### Tailwind CSS
- Utility-first CSS
- Customização de tema
- Animações e transições
- Design responsivo
- Glassmorphism effects

---

## 🐛 Troubleshooting

### Porta 8080 já em uso
```bash
# Encontrar processo usando a porta
lsof -i :8080

# Encerrar processo
kill -9 <PID>
```

### Erro de CORS
Verifique se o backend está configurado corretamente em `application.properties`:
```properties
spring.web.cors.allowed-origins=http://localhost:5173
```

### Assets não carregam
Certifique-se de que os arquivos estão em `frontend/src/assets/`:
- `background.mp4`
- `theme.mp3`

### Erro ao compilar Backend
```bash
# Limpar cache do Maven
cd backend
./mvnw clean

# Recompilar
./mvnw install
```

---

## 📈 Possíveis Melhorias

- [ ] Adicionar testes unitários (JUnit, Mockito)
- [ ] Implementar testes E2E (Cypress)
- [ ] Adicionar autenticação JWT
- [ ] Persistência de histórico em banco de dados
- [ ] Deploy com Docker e Docker Compose
- [ ] CI/CD com GitHub Actions
- [ ] Adicionar mais tipos de filtros
- [ ] Suporte a filtros compostos (AND/OR)
- [ ] Exportar resultados em CSV/JSON
- [ ] Dark/Light mode toggle

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

---

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

---

## 👨‍💻 Autor

**Luiz Felipe de Oliveira**
- GitHub: [@luizfxdev](https://github.com/luizfxdev)
- LinkedIn: [in/luizfxdev](https://www.linkedin.com/in/luizfxdev)
- Portfólio: [luizfxdev.com.br](https://luizfxdev.com.br)

---

## 🙏 Agradecimentos

Agradecimentos especiais à comunidade Java e React por fornecer ferramentas incríveis que tornam o desenvolvimento moderno uma experiência incrível.

---

<div align="center">
  <p>Desenvolvido com 💙 e ☕ por Luiz Felipe</p>
  <p>⭐ Se este projeto te ajudou, considere dar uma estrela!</p>
</div>
