# react-core-shared

Biblioteca compartilhada de design system, componentes reutilizáveis, utilitários, tipos e tokens de tema para os projetos do Projeto Inclus.

> **Nota:** Este é um repositório somente leitura. Alterações são feitas exclusivamente pelo mantenedor.

## Adicionar a um projeto

```bash
git submodule add https://github.com/Projeto-Inclus/react-core-shared.git src/shared/react-core-shared
```

Esse comando cria automaticamente:
- O arquivo `.gitmodules` na raiz do projeto
- O registro do submodule no `.git/config`
- O clone do repositório em `src/shared/react-core-shared`

Depois, commitar a mudança:

```bash
git add .gitmodules src/shared/react-core-shared
git commit -m "Adiciona react-core-shared como submodule"
```

## Configurar clone automático

Para que qualquer pessoa que clonar o projeto já baixe o submodule automaticamente:

```bash
# Clone com submodule
git clone --recurse-submodules https://github.com/seu-usuario/seu-projeto.git

# Ou configura globalmente (vale para todos os projetos)
git config --global submodule.recurse true
```

Se já clonou sem `--recurse-submodules`:

```bash
git submodule init
git submodule update
```

## Manter atualizado

Para puxar as versões mais recentes do react-core-shared:

```bash
git submodule update --remote src/shared/react-core-shared
```

Depois, commitar a mudança de referência:

```bash
git add src/shared/react-core-shared
git commit -m "Atualiza react-core-shared"
```

## Estrutura

```
react-core-shared/
├── components/       # Design system (buttons, inputs, overlays, typography, etc.)
├── contexts/         # AuthProvider e useAuth
├── pages/            # Documentação do design system
├── theme/            # Pipeline de geração de tokens de cor
├── types/            # Tipos compartilhados (auth, color_pallets, sidebar)
└── util/             # Utilitários (cn, mask)
```

## Dependências

O projeto que consumir este submodule precisa ter instalado:

| Pacote       | Versão  | Tipo            |
| ------------ | ------- | --------------- |
| react        | >= 19   | peerDependency  |
| react-dom    | >= 19   | peerDependency  |
| tailwindcss  | >= 4    | peerDependency  |
| clsx         | ^2      | dependency      |
| tailwind-merge | ^3   | dependency      |
| @mdi/js      | ^7      | dependency      |
| @mdi/react   | ^1      | dependency      |

## Uso nos componentes

```typescript
// Imports usando o alias configurado no tsconfig
import Button from '@/shared/react-core-shared/components/buttons/button'
import { cn } from '@/shared/react-core-shared/util/cn'
import { useAuth } from '@/shared/react-core-shared/contexts/auth-context'
```

> **Nota:** Ajuste o alias de import conforme a configuração de `tsconfig.json` do seu projeto.
