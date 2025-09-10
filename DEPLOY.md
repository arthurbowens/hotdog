# 🚀 Guia de Deploy - Site Hotdog

Este guia contém instruções para fazer deploy do site em diferentes plataformas.

## 📋 Pré-requisitos

1. **Build de Produção**: Execute `npm run build` para gerar os arquivos de produção
2. **Pasta de Saída**: Os arquivos estarão em `dist/hotdog/`

## 🌐 Opções de Deploy

### 1. Netlify (Recomendado)

**Opção A - Drag & Drop:**
1. Acesse [netlify.com](https://netlify.com)
2. Faça login/cadastro
3. Arraste a pasta `dist/hotdog` para a área de deploy
4. Seu site estará online em alguns segundos!

**Opção B - GitHub:**
1. Faça push do código para o GitHub
2. Conecte o repositório no Netlify
3. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist/hotdog`
4. Deploy automático a cada push!

### 2. Vercel

**Opção A - CLI:**
```bash
npm i -g vercel
vercel --prod
```

**Opção B - GitHub:**
1. Conecte o repositório no Vercel
2. Deploy automático configurado!

### 3. GitHub Pages

1. Ative o GitHub Pages no repositório
2. Configure a source como "GitHub Actions"
3. O workflow já está configurado em `.github/workflows/deploy.yml`

### 4. Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Selecione a pasta dist/hotdog
firebase deploy
```

## ⚙️ Configurações Importantes

### URLs de Produção
Após o deploy, atualize as seguintes configurações:

1. **WhatsApp**: Altere o número em `src/app/pages/contato/contato.component.ts`
2. **Google Maps**: Atualize o iframe em `src/app/pages/contato/contato.component.html`
3. **Endereço**: Modifique em `src/app/pages/contato/contato.component.ts`

### Domínio Personalizado
- **Netlify**: Settings > Domain Management
- **Vercel**: Settings > Domains
- **GitHub Pages**: Settings > Pages

## 🔧 Otimizações

### Performance
- ✅ Lazy loading configurado
- ✅ Tree shaking ativo
- ✅ Minificação habilitada
- ✅ Gzip/Brotli compression

### SEO
- ✅ Meta tags configuradas
- ✅ Sitemap automático
- ✅ URLs amigáveis
- ✅ Open Graph tags

## 📱 Testes

Após o deploy, teste:
- [ ] Responsividade (mobile/desktop)
- [ ] Navegação entre páginas
- [ ] Carrinho de compras
- [ ] Integração WhatsApp
- [ ] Google Maps
- [ ] Performance (PageSpeed Insights)

## 🆘 Troubleshooting

### Erro 404 em rotas
- Verifique se o arquivo `netlify.toml` ou `vercel.json` está configurado
- Configure redirects para SPA

### Imagens não carregam
- Verifique se as imagens estão na pasta `src/assets/img/`
- Use URLs absolutas para imagens externas

### WhatsApp não funciona
- Verifique se o número está no formato correto: `5511999999999`
- Teste em dispositivo móvel

## 📞 Suporte

Para dúvidas sobre deploy, consulte:
- [Documentação Netlify](https://docs.netlify.com/)
- [Documentação Vercel](https://vercel.com/docs)
- [Documentação GitHub Pages](https://docs.github.com/en/pages)

---

**🎉 Parabéns! Seu site de hotdog está online!** 🌭
