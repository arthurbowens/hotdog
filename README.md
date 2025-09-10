# 🌭 Hotdog Site

Site institucional profissional para divulgação de produtos de hotdog, desenvolvido em Angular com Tailwind CSS.

## 🚀 Funcionalidades

- **Página Inicial**: Banner com frase de impacto e destaques
- **Cardápio**: Lista de produtos com cards individuais
- **Carrinho de Pedidos**: Sistema de carrinho integrado com WhatsApp
- **Contato**: Informações de contato, endereço e horário de funcionamento
- **Design Responsivo**: Otimizado para desktop e mobile
- **Integração WhatsApp**: Pedidos diretos via WhatsApp

## 🛠️ Tecnologias

- Angular 17
- Tailwind CSS
- TypeScript
- RxJS
- HTML5/CSS3

## 📦 Instalação

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o projeto:
   ```bash
   npm start
   ```

4. Acesse `http://localhost:4200`

## 🏗️ Build para Produção

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

## 📱 Deploy

O projeto está configurado para deploy em:
- **Netlify**: Faça upload da pasta `dist/`
- **Vercel**: Conecte o repositório e configure o build
- **GitHub Pages**: Use a pasta `dist/` como source

## 🎨 Personalização

### Cores
As cores do tema estão definidas em `tailwind.config.js`:
- Primary: #FF6B35 (Laranja)
- Secondary: #F7931E (Laranja claro)
- Dark: #8B4513 (Marrom)

### Produtos
Edite o arquivo `src/assets/cardapio.json` para modificar os produtos.

### Contato
Altere as informações de contato em `src/app/pages/contato/contato.component.ts`.

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── navbar/         # Barra de navegação
│   │   ├── footer/         # Rodapé
│   │   └── produto-card/   # Card de produto
│   ├── pages/              # Páginas principais
│   │   ├── home/           # Página inicial
│   │   ├── cardapio/       # Cardápio
│   │   ├── contato/        # Contato
│   │   └── carrinho/       # Carrinho
│   ├── services/           # Serviços
│   │   ├── carrinho.service.ts
│   │   └── produto.service.ts
│   └── models/             # Interfaces TypeScript
├── assets/
│   ├── cardapio.json       # Dados dos produtos
│   └── img/                # Imagens
└── styles.scss             # Estilos globais
```

## 🔧 Scripts Disponíveis

- `npm start`: Executa o servidor de desenvolvimento
- `npm run build`: Gera build de produção
- `npm run watch`: Build em modo watch
- `npm test`: Executa os testes

## 📞 Suporte

Para dúvidas ou sugestões, entre em contato através do WhatsApp ou email configurado no site.

---

Desenvolvido com ❤️ para sua tia e seu negócio de hotdog! 🌭# hotdog
