# Portfolio Admin Frontend - Hostinger Version

Este é o frontend do sistema Portfolio Admin, preparado especificamente para deploy no Hostinger. O projeto foi configurado para se conectar ao backend Node.js/Express.js também hospedado no Hostinger.

## Características

- **Framework**: React 19 com Vite
- **UI Library**: Radix UI + Tailwind CSS
- **Roteamento**: React Router DOM
- **Build Tool**: Vite
- **Gerenciador de Pacotes**: pnpm

## Configuração para Hostinger

### Variáveis de Ambiente

Antes do deploy, configure as variáveis de ambiente no arquivo `.env.production`:

```env
VITE_API_BASE_URL=https://seu-dominio-backend.com
VITE_NODE_ENV=production
```

### Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ProjectList.jsx  # Lista de projetos
│   ├── ProjectDetail.jsx # Detalhes do projeto
│   └── ui/             # Componentes de UI (Radix UI)
├── config/
│   └── api.js          # Configuração da API
├── App.jsx             # Componente principal
└── AppRouter.jsx       # Configuração de rotas
```

## Instalação e Desenvolvimento

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado) ou npm

### Instalação

```bash
# Instalar dependências
pnpm install

# ou com npm
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# ou com npm
npm run dev
```

O servidor de desenvolvimento estará disponível em `http://localhost:3000`.

### Build para Produção

```bash
# Gerar build de produção
pnpm build

# ou com npm
npm run build
```

Os arquivos de produção serão gerados no diretório `dist/`.

### Preview do Build

```bash
# Visualizar build de produção localmente
pnpm preview

# ou com npm
npm run preview
```

## Deploy no Hostinger

### Método 1: Upload Manual

1. **Gerar build de produção**:
   ```bash
   pnpm build
   ```

2. **Configurar variáveis de ambiente**:
   - Edite `.env.production` com a URL do seu backend
   - Certifique-se de que `VITE_API_BASE_URL` aponta para o backend no Hostinger

3. **Upload dos arquivos**:
   - Acesse o painel do Hostinger
   - Navegue até o File Manager
   - Faça upload do conteúdo da pasta `dist/` para o diretório `public_html`

4. **Configurar redirecionamentos**:
   - O arquivo `public/_redirects` já está configurado para SPAs
   - Certifique-se de que ele foi incluído no upload

### Método 2: Git Deploy (se disponível)

1. **Conectar repositório**:
   - Configure o repositório Git no painel do Hostinger
   - Defina a branch de produção

2. **Configurar build**:
   - Comando de build: `npm run build`
   - Diretório de publicação: `dist`

3. **Variáveis de ambiente**:
   - Configure `VITE_API_BASE_URL` no painel do Hostinger
   - Configure outras variáveis conforme necessário

## Configuração da API

O frontend está configurado para se conectar ao backend através do arquivo `src/config/api.js`. Este arquivo centraliza todas as configurações de endpoints e fornece funções utilitárias para fazer requisições.

### Endpoints Disponíveis

- **Autenticação**: Login, registro, verificação de token
- **Projetos**: CRUD completo de projetos
- **Imagens**: Upload e gerenciamento de imagens
- **Usuários**: Gerenciamento de usuários
- **Homepage**: Configurações da página inicial

### Exemplo de Uso

```javascript
import { apiRequest, API_CONFIG } from './config/api.js';

// Buscar lista de projetos
const projects = await apiRequest(API_CONFIG.endpoints.projects.list);

// Buscar projeto específico
const project = await apiRequest(API_CONFIG.endpoints.projects.detail(id));
```

## Integração com Backend

O frontend está preparado para se integrar perfeitamente com o backend Node.js/Express.js. Certifique-se de:

1. **CORS configurado**: O backend deve permitir requisições do domínio do frontend
2. **URLs corretas**: Configure `VITE_API_BASE_URL` com a URL correta do backend
3. **HTTPS**: Use HTTPS tanto no frontend quanto no backend em produção

## Estrutura de Componentes

### ProjectList
- Lista todos os projetos disponíveis
- Conecta-se ao endpoint `/api/projects`
- Exibe título, descrição e link para detalhes

### ProjectDetail
- Exibe detalhes completos de um projeto
- Conecta-se ao endpoint `/api/projects/:id`
- Mostra imagens associadas ao projeto

### Configuração de UI
- Utiliza Radix UI para componentes acessíveis
- Tailwind CSS para estilização
- Componentes reutilizáveis na pasta `ui/`

## Solução de Problemas

### Erro de CORS
Se encontrar erros de CORS:
1. Verifique se o backend está configurado para permitir o domínio do frontend
2. Confirme se `VITE_API_BASE_URL` está correto
3. Verifique se ambos (frontend e backend) estão usando HTTPS

### Erro 404 em Rotas
Se as rotas do React Router retornarem 404:
1. Verifique se o arquivo `_redirects` está no diretório correto
2. Confirme se o servidor está configurado para SPAs
3. Teste localmente com `pnpm preview`

### Problemas de Build
Se o build falhar:
1. Verifique se todas as dependências estão instaladas
2. Confirme se as variáveis de ambiente estão configuradas
3. Execute `pnpm install` novamente

## Performance e Otimização

O projeto inclui várias otimizações:

- **Code Splitting**: Chunks separados para vendor, router e UI
- **Minificação**: Código minificado com Terser
- **Cache Headers**: Headers de cache configurados para assets
- **Lazy Loading**: Componentes carregados sob demanda

## Segurança

Headers de segurança configurados:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`

## Suporte

Para suporte ou dúvidas sobre o deploy no Hostinger:
1. Consulte a documentação oficial do Hostinger
2. Verifique os logs de build no painel de controle
3. Teste localmente antes do deploy

## Licença

Este projeto está licenciado sob a licença ISC.

