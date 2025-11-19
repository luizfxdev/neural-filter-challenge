#!/bin/bash

# Script para iniciar Backend e Frontend simultaneamente
# Neural Filter Challenge

echo "╔════════════════════════════════════════════════╗"
echo "║   🧠 Neural Filter Challenge - Startup 🧠     ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para verificar se uma porta está em uso
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1; then
        return 0
    else
        return 1
    fi
}

# Verificar se as portas estão livres
echo -e "${YELLOW}🔍 Verificando disponibilidade das portas...${NC}"
if check_port 8080; then
    echo -e "${RED}❌ Porta 8080 já está em uso!${NC}"
    echo -e "${YELLOW}   Por favor, libere a porta ou encerre o processo existente.${NC}"
    exit 1
fi

if check_port 5173; then
    echo -e "${RED}❌ Porta 5173 já está em uso!${NC}"
    echo -e "${YELLOW}   Por favor, libere a porta ou encerre o processo existente.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Portas disponíveis!${NC}"
echo ""

# Criar diretório de logs se não existir
mkdir -p logs

# Iniciar Backend (Spring Boot)
echo -e "${BLUE}🚀 Iniciando Backend (Spring Boot)...${NC}"
cd backend

if [ ! -f "mvnw" ]; then
    echo -e "${RED}❌ Maven Wrapper não encontrado!${NC}"
    echo -e "${YELLOW}   Execute 'mvn -N io.takari:maven:wrapper' no diretório backend${NC}"
    exit 1
fi

chmod +x mvnw
./mvnw spring-boot:run > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✅ Backend iniciado (PID: $BACKEND_PID)${NC}"
echo ""

# Aguardar backend inicializar
echo -e "${YELLOW}⏳ Aguardando backend inicializar (15 segundos)...${NC}"
sleep 15

# Iniciar Frontend (React + Vite)
echo -e "${BLUE}🚀 Iniciando Frontend (React + Vite)...${NC}"
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Instalando dependências do frontend...${NC}"
    npm install
fi

npm run dev > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✅ Frontend iniciado (PID: $FRONTEND_PID)${NC}"
echo ""

# Salvar PIDs para poder encerrar depois
cd ..
echo $BACKEND_PID > logs/backend.pid
echo $FRONTEND_PID > logs/frontend.pid

echo "╔════════════════════════════════════════════════╗"
echo "║         ✨ Aplicação Iniciada! ✨             ║"
echo "╠════════════════════════════════════════════════╣"
echo "║  Backend:  http://localhost:8080               ║"
echo "║  Frontend: http://localhost:5173               ║"
echo "║                                                ║"
echo "║  Logs:                                         ║"
echo "║  - Backend:  logs/backend.log                  ║"
echo "║  - Frontend: logs/frontend.log                 ║"
echo "║                                                ║"
echo "║  Para encerrar: ./stop.sh ou Ctrl+C            ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Aguardar interrupção
wait