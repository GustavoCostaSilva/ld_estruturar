# 🚀 Deploy no Vercel - VORTEXA

## ✅ Pré-requisitos
- Conta no [Vercel](https://vercel.com)
- Repositório Git (GitHub, GitLab ou Bitbucket)

## 📝 Passo a Passo

### Opção 1: Deploy via CLI (Recomendado)

1. **Instalar Vercel CLI**
```bash
npm install -g vercel
```

2. **Fazer Login**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Deploy para Produção**
```bash
vercel --prod
```

### Opção 2: Deploy via Dashboard

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Conecte seu repositório Git
3. Configure o projeto:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install --legacy-peer-deps`

4. Clique em **Deploy**

## ⚙️ Configurações Importantes

O arquivo `vercel.json` já está configurado com:
- ✅ Build command correto
- ✅ Output directory (dist)
- ✅ Install command com --legacy-peer-deps (necessário para React 19)
- ✅ Rewrites para SPA routing

## 🔧 Variáveis de Ambiente

Se você tiver variáveis de ambiente no arquivo `.env.local`, adicione-as no Vercel Dashboard:

1. Vá para **Settings** → **Environment Variables**
2. Adicione suas variáveis:
   - `GEMINI_API_KEY` (se aplicável)

## 🐛 Troubleshooting

### Build falha no Vercel
- Certifique-se que o `vercel.json` está no root do projeto
- Verifique se o install command está usando `--legacy-peer-deps`

### Página em branco após deploy
- Verifique o console do navegador para erros
- Confirme que os rewrites estão configurados corretamente no `vercel.json`

### Erros de dependências
- O React 19 requer `--legacy-peer-deps` durante a instalação
- Isso já está configurado no `vercel.json`

## ✨ Próximos Passos

Após o deploy:
1. Teste o site no URL fornecido pelo Vercel
2. Configure um domínio customizado (se desejar)
3. Configure variáveis de ambiente de produção

---

**Nota:** O build local já foi testado e está funcionando! ✅
