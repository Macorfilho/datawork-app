# DataWork App

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Expo](https://img.shields.io/badge/Expo-54-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![Status: ativo](https://img.shields.io/badge/status-ativo-success?style=for-the-badge)]()

## Visão Geral

O **DataWork App** é um dashboard pessoal de produtividade para gerenciamento de tarefas profissionais, desenvolvido em React Native com TypeScript e Expo Go. É a solução criativa criada para o tema "DataWork: Inteligência Analítica no Mundo Corporativo", da disciplina *Advanced Programming & Mobile Dev* (FIAP — 2º Semestre 2025, Global Solution).

O aplicativo permite criar, visualizar, atualizar e deletar tarefas de forma visual e intuitiva, com estatísticas em tempo real sobre a produtividade do usuário — tudo persistido localmente no dispositivo via AsyncStorage.

Diferencial do projeto: demonstra um fluxo completo de **CRUD** com persistência local (AsyncStorage), ciclo de status de tarefas em um toque, prioridades, filtros e um dashboard analítico com gráfico de pizza e taxa de conclusão.

## Tecnologias Utilizadas

| Categoria | Tecnologia | Uso no projeto |
|---|---|---|
| Framework | React Native 0.81.5 | Interface mobile multiplataforma |
| Linguagem | TypeScript 5.9 | Tipagem de tarefas, estados e estatísticas |
| Plataforma | Expo SDK 54 | Execução via Expo Go (QR Code) |
| Navegação | @react-navigation/bottom-tabs + native-stack | Abas (Tarefas / Estatísticas) e tela modal de nova tarefa |
| Persistência | @react-native-async-storage/async-storage | CRUD local das tarefas (key `@datawork_tasks`) |
| Gráficos | react-native-chart-kit + react-native-svg | Gráfico de pizza da distribuição de tarefas |
| UI | react-native-safe-area-context / react-native-screens | Áreas seguras e performance de navegação |

## Arquitetura & Funcionalidades

O app usa **navegação por abas** (`createBottomTabNavigator`), com a aba "Tarefas" contendo uma pilha interna (`HomeScreen` + `AddTaskScreen` em modal) e a aba "Estatísticas" isolada. A lógica de persistência está centralizada no serviço `storageService.ts`, e os tipos de domínio em `types/Task.ts` (enum `TaskStatus`: `TODO`, `IN_PROGRESS`, `COMPLETED`).

```
App.tsx → NavigationContainer → Tab Navigator
  ├── HomeStack (aba Tarefas)
  │   ├── HomeScreen ──► filtros + lista (FlatList)
  │   └── AddTaskScreen (modal) ──► título, descrição e prioridade
  └── StatisticsScreen (aba Estatísticas)
        └── TaskChart (PieChart) + taxa de conclusão + concluídas recentes
            └── storageService.ts ──► AsyncStorage (@datawork_tasks)
```

**Funcionalidades implementadas:**

- **Gerenciamento de tarefas (CRUD completo)**: adicionar, listar, atualizar e deletar tarefas, tudo persistido localmente em AsyncStorage.
- **Ciclo de status em um toque**: tocar em uma tarefa avança o status (A Fazer → Em Andamento → Concluída → A Fazer), registrando o timestamp de conclusão (`completedAt`).
- **Sistema de prioridades**: Baixa, Média e Alta, exibidas como badges coloridos no card da tarefa.
- **Filtros por status**: botões "Todas", "A Fazer", "Andamento" e "Concluídas" no topo da tela inicial.
- **Dashboard com gráficos**: gráfico de pizza (react-native-chart-kit) com a distribuição de tarefas por status, total de tarefas, taxa de conclusão (%) e lista das 5 tarefas concluídas mais recentes.
- **Remoção com confirmação**: manter pressionada a tarefa abre o menu de opções com "Deletar".
- **Pull-to-refresh**: recarga manual da lista e das estatísticas.
- **Interface moderna**: design limpo com paleta de cores centralizada em `utils/colors.ts`.

## Instalação e Configuração

**Pré-requisitos:**

- Node.js versão 18 ou superior
- npm ou yarn
- Expo Go instalado no smartphone ([expo.dev/client](https://expo.dev/client))

**Passo a passo:**

```bash
git clone https://github.com/Macorfilho/datawork-app.git
cd datawork-app

npm install
# ou
yarn install
```

O app não requer variáveis de ambiente ou chaves de API.

## Como Executar / Exemplos de Uso

```bash
npm start        # inicia o servidor do Expo e exibe o QR Code
npx expo start   # alternativa equivalente
npm run android  # emulador Android
npm run ios      # simulador iOS (apenas macOS)
npm run web      # navegador
```

- **Android**: abra o app Expo Go e escaneie o QR Code.
- **iOS**: abra a câmera nativa do iPhone e escaneie o QR Code.

**Guia de uso:**

1. **Adicionar uma tarefa**: toque no botão "+" na tela inicial, preencha título, descrição e prioridade.
2. **Mudar status**: toque em uma tarefa para avançar seu status (A Fazer → Em Andamento → Concluída).
3. **Deletar tarefa**: mantenha pressionado e selecione "Deletar".
4. **Filtrar tarefas**: use os botões de filtro no topo da tela inicial.
5. **Ver estatísticas**: acesse a aba "Estatísticas" para ver o gráfico de pizza, a taxa de conclusão e as tarefas concluídas recentemente.

**Demonstração do fluxo CRUD com AsyncStorage:**

- **Create**: adicionar novas tarefas.
- **Read**: carregar tarefas salvas ao abrir o app.
- **Update**: atualizar status e informações das tarefas.
- **Delete**: remover tarefas.

Para comprovar a persistência: adicione algumas tarefas, feche o aplicativo completamente e abra novamente — as tarefas estarão lá.

## Contato / Créditos

Desenvolvido por Marcelo R. Corner Filho.

- Portfólio: https://marcelocorner.dev
- GitHub: https://github.com/Macorfilho
- LinkedIn: https://www.linkedin.com/in/marcelocorner

**Projeto de equipe** (Global Solution — *Advanced Programming & Mobile Dev*, FIAP, 2º Semestre 2025):

- Marcelo Rodriguez Corner Filho — RM 98828
- Amanda Maia Ballet — RM 550432
- Pedro Cara Nascimento — RM 99557

Projeto desenvolvido para fins educacionais.