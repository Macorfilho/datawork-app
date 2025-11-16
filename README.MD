# DataWork App - Dashboard Pessoal de Produtividade

Aplicativo de gerenciamento de tarefas desenvolvido em React Native com TypeScript e Expo Go para a disciplina de Advanced Programming & Mobile Dev (FIAP - 2º Semestre 2025).

## 📱 Sobre o Projeto

O **DataWork App** é uma solução criativa para o tema "DataWork: Inteligência Analítica no Mundo Corporativo". O aplicativo permite que os usuários gerenciem suas tarefas profissionais de forma visual e intuitiva, com estatísticas em tempo real sobre sua produtividade.

### Funcionalidades Principais

- ✅ **Gerenciamento de Tarefas**: Criar, visualizar, atualizar e deletar tarefas
- 📊 **Dashboard com Gráficos**: Visualização em gráfico de pizza da distribuição de tarefas
- 🎯 **Sistema de Prioridades**: Classificação de tarefas por prioridade (Baixa, Média, Alta)
- 🔄 **Controle de Status**: Três estados (A Fazer, Em Andamento, Concluída)
- 📈 **Estatísticas**: Taxa de conclusão e histórico de tarefas concluídas
- 💾 **Persistência Local**: Dados salvos localmente usando AsyncStorage
- 🎨 **Interface Moderna**: Design limpo e intuitivo

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **TypeScript** - Tipagem estática para JavaScript
- **Expo** - Plataforma para desenvolvimento React Native
- **AsyncStorage** - Persistência de dados local
- **React Navigation** - Navegação entre telas
- **React Native Chart Kit** - Biblioteca de gráficos

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) instalado no seu smartphone

## 🚀 Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd datawork-app
```

### 2. Instale as dependências

```bash
npm install
```

Ou se preferir usar yarn:

```bash
yarn install
```

### 3. Inicie o projeto

```bash
npm start
```

Ou:

```bash
npx expo start
```

### 4. Execute no seu dispositivo

Após executar o comando acima, você verá um QR Code no terminal.

- **Android**: Abra o app Expo Go e escaneie o QR Code
- **iOS**: Abra a câmera nativa do iPhone e escaneie o QR Code

Alternativamente, você pode executar em um emulador:

```bash
# Para Android
npm run android

# Para iOS (apenas no macOS)
npm run ios
```

## 📁 Estrutura do Projeto

```
DataWorkApp/
├── App.tsx                 # Componente principal com navegação
├── src/
│   ├── screens/           # Telas do aplicativo
│   │   ├── HomeScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   └── StatisticsScreen.tsx
│   ├── components/        # Componentes reutilizáveis
│   │   ├── TaskCard.tsx
│   │   ├── TaskChart.tsx
│   │   └── Header.tsx
│   ├── types/            # Definições de tipos TypeScript
│   │   └── Task.ts
│   ├── services/         # Serviços (AsyncStorage)
│   │   └── storageService.ts
│   └── utils/            # Utilitários
│       └── colors.ts
├── package.json
├── tsconfig.json
└── README.md
```

## 🎯 Como Usar o App

1. **Adicionar uma tarefa**: Toque no botão "+" na tela inicial
2. **Mudar status**: Toque em uma tarefa para avançar seu status (A Fazer → Em Andamento → Concluída)
3. **Deletar tarefa**: Mantenha pressionado em uma tarefa e selecione "Deletar"
4. **Filtrar tarefas**: Use os botões de filtro no topo da tela inicial
5. **Ver estatísticas**: Acesse a aba "Estatísticas" para ver seus gráficos e métricas

## 💡 Demonstração do AsyncStorage

O aplicativo demonstra o uso do AsyncStorage nas seguintes operações:

- **Create**: Adicionar novas tarefas
- **Read**: Carregar tarefas salvas ao abrir o app
- **Update**: Atualizar status e informações de tarefas
- **Delete**: Remover tarefas

Para comprovar a persistência:

1. Adicione algumas tarefas
2. Feche o aplicativo completamente
3. Abra novamente
4. ✅ As tarefas estarão lá!

## 👥 Equipe

- Marcelo Rodriguez Corner Filho - RM 98828
- Amanda Maia Ballet - RM 550432
- Pedro Cara Nascimento - RM 99557

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais como parte da Global Solution da FIAP.
