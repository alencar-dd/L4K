# L4K Estética Automotiva — site piloto (protótipo NÃO OFICIAL)

Landing page demonstrativa para apresentação comercial. Não foi publicada e não representa a empresa oficialmente.
Dados de contato, serviços e imagens são ilustrativos até a confirmação do proprietário.

## Tecnologia
HTML + CSS + JavaScript puro, sem build e sem dependências (apenas Google Fonts). Sem banco de dados, sem agendamento.

## Estrutura
```
index.html        página única
css/styles.css    estilos e tokens de design
js/config.js      >>> DADOS EDITÁVEIS: WhatsApp, serviços, galeria, endereço, horário
js/main.js        menu, serviços, galeria, lightbox, links do WhatsApp
assets/img/       fotos (ver assets/img/README.md)
```

## Executar localmente
Abra `index.html` no navegador, ou, para simular um servidor:
```
python3 -m http.server 8000   # depois acesse http://localhost:8000
```

## Trocar o número do WhatsApp
Edite **somente** `whatsapp` em `js/config.js`. Formato: `55` + DDD + número, sem espaços ou símbolos (ex.: `5587912345678`).
Todos os botões (incluindo o flutuante) usam essa variável. O número atual é fictício.

## Editar informações
- Serviços, textos e fotos: `services` em `js/config.js`
- Endereço e horário: `contact.address` e `contact.hours` (enquanto `null`, aparece "A confirmar")
- Mapa: preencha `contact.mapEmbedUrl` apenas após confirmar o endereço
- Redes sociais: adicionar no rodapé somente com links confirmados

## Preparar a publicação (futuro, com autorização do proprietário)
1. Substituir o número, os dados de contato e as fotos reais ou licenciadas.
2. Remover o aviso de protótipo (rodapé) e a tag `<meta name="robots" content="noindex">` em `index.html`.
3. Hospedar como site estático (GitHub Pages, Netlify, Cloudflare Pages ou similar) e, se desejado, apontar um domínio.
4. Opcional: otimizar imagens (WebP) e adicionar dados estruturados (JSON-LD) com informações confirmadas.
