# Seu Barriga

Aplicacao web para acompanhar o saldo e organizar transacoes financeiras de forma simples.

## Tecnologias

- React
- Vite
- JavaScript
- CSS

## Funcionalidades

- Visualizacao do saldo atual
- Cadastro de entradas e saidas
- Listagem de transacoes
- Interface responsiva

## Como executar

### Pre-requisitos

- Node.js 18 ou superior
- npm

### Instalacao

1. Clone o repositorio:

	```bash
	git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
	cd SEU-REPOSITORIO/frontend
	```

2. Instale as dependencias:

	```bash
	npm install
	```

3. Inicie o servidor de desenvolvimento:

	```bash
	npm run dev
	```

4. Acesse a URL exibida no terminal, normalmente `http://localhost:5173`.

## Scripts disponiveis

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera a versao de producao
- `npm run preview`: visualiza a versao de producao localmente
- `npm run lint`: verifica problemas de lint no projeto

## Build para producao

```bash
npm run build
```

Os arquivos gerados ficam na pasta `dist/`.

## Publicacao no GitHub

Depois de criar um repositorio no GitHub, execute na pasta raiz do projeto:

```bash
git init
git add .
git commit -m "feat: inicializa projeto Seu Barriga"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Substitua `SEU-USUARIO/SEU-REPOSITORIO` pelo endereco do seu repositorio.
