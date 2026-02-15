# 🚀 Diagnóstico de Maturidade Empresarial - Deploy Vercel

## 📦 Como publicar no Vercel

### Passo 1: Criar conta no Vercel (GRÁTIS)

1. Acesse: https://vercel.com/signup
2. Clique em **"Continue with GitHub"** (recomendado)
   - Ou use email se preferir
3. Confirme sua conta

### Passo 2: Criar conta no GitHub (se não tiver)

1. Acesse: https://github.com/signup
2. Crie sua conta gratuita
3. Confirme seu email

### Passo 3: Fazer upload do projeto

**Opção A: Via GitHub Desktop (MAIS FÁCIL)**

1. Baixe o GitHub Desktop: https://desktop.github.com
2. Instale e faça login
3. Clique em "File" → "New Repository"
4. Nome: `diagnostico-maturidade`
5. Local: escolha onde salvou esta pasta
6. Clique em "Create Repository"
7. Clique em "Publish repository"
8. Desmarque "Keep this code private" (deixe público)
9. Clique em "Publish Repository"

**Opção B: Fazer upload manual no GitHub**

1. Vá em: https://github.com/new
2. Nome do repositório: `diagnostico-maturidade`
3. Clique em "Create repository"
4. Clique em "uploading an existing file"
5. Arraste TODOS os arquivos desta pasta
6. Clique em "Commit changes"

### Passo 4: Deploy no Vercel

1. Acesse: https://vercel.com/new
2. Clique em "Import Git Repository"
3. Selecione o repositório `diagnostico-maturidade`
4. Clique em "Import"
5. **AGUARDE 2-3 minutos** (Vercel vai instalar e buildar automaticamente)
6. ✅ **PRONTO!** Vai aparecer sua URL

### Passo 5: Personalizar URL (opcional)

1. No dashboard do Vercel, vá em "Settings"
2. Em "Domains", adicione um domínio personalizado
3. Ou use o gratuito: `seu-projeto.vercel.app`

---

## 🔧 Se der erro no build

Entre no terminal e rode:

```bash
npm install
npm run build
```

Se funcionar localmente, funciona no Vercel.

---

## 📱 Testando localmente antes de publicar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

---

## ✅ Checklist pós-deploy

- [ ] Testar preenchimento de dados
- [ ] Verificar se email chega
- [ ] Conferir Google Sheets
- [ ] Testar botão WhatsApp
- [ ] Testar em mobile

---

## 🆘 Precisa de ajuda?

Me mande mensagem mostrando o erro!

---

**Desenvolvido para Anna Carolina Cecim**
Advocacia Empresarial Estratégica
