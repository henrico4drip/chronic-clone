# Chronic Clone - Site Independente

Clone do site Chronic420 com modificações para funcionamento totalmente independente.

## 🚀 Funcionalidades

- ✅ Site totalmente funcional offline
- ✅ Links de categorias corrigidos para funcionamento local
- ✅ Botões do WhatsApp removidos
- ✅ Navegação independente do site original
- ✅ Estrutura completa de produtos e categorias

## 📁 Estrutura do Projeto

```
├── index.html          # Página principal
├── categoria/          # Páginas de categorias
├── produto/           # Páginas de produtos
├── cliente/           # Área do cliente
├── stores/            # Assets (CSS, JS, imagens)
├── common/            # Recursos compartilhados
└── README.md          # Este arquivo
```

## 🛠️ Como Executar

### Opção 1: Servidor Python (Recomendado)
```bash
python3 -m http.server 8000
```
Acesse: http://localhost:8000

### Opção 2: Servidor Node.js
```bash
npx http-server -p 8000
```

### Opção 3: Live Server (VS Code)
Instale a extensão Live Server e clique em "Go Live"

## 🔧 Modificações Realizadas

### 1. Correção de Links
- Substituídos todos os links absolutos `https://www.chronic420.com.br/categoria/` por caminhos relativos `categoria/`
- Adicionada extensão `.html` aos links de categoria
- Garantido funcionamento independente da navegação

### 2. Remoção de Elementos
- Removidos todos os botões e links do WhatsApp
- Mantida a funcionalidade principal do site

## 📱 Compatibilidade

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Mobile (iOS Safari, Chrome Mobile)
- ✅ Tablet (iPad, Android)

## 🚀 Deploy

Este projeto pode ser hospedado em:
- GitHub Pages
- Netlify
- Vercel
- Qualquer servidor web estático

## 📝 Notas

- Todos os assets estão incluídos localmente
- Não há dependências externas obrigatórias
- Site funciona completamente offline após o primeiro carregamento

## 🤝 Contribuição

Para contribuir com melhorias:
1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

---

**Projeto criado para fins educacionais e de demonstração.**