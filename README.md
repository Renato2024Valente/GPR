# Galeria por Sala (100% estática)

✅ Funciona no GitHub Pages (HTML/CSS/JS)  
✅ Menu com turmas: 7º, 8º, 9º, 1º, 2º  
✅ Cada turma tem uma senha:
- 7º anos: bicudo7ºanos
- 8º anos: bicudo8ºanos
- 9º anos: bicudo9ºanos
- 1º anos: bicudo1ºanos
- 2º anos: bicudo2ºanos

> Importante: por ser estático, essa senha é **apenas para acesso simples** (não é segurança forte).
> Para proteção real, precisa backend (PHP/Node) + login.

## Como adicionar fotos em cada turma
1) Coloque as imagens na pasta certa:
- `imagens/7ano/`
- `imagens/8ano/`
- `imagens/9ano/`
- `imagens/1ano/`
- `imagens/2ano/`

2) Abra o arquivo `app.js` e adicione um item na lista da turma:
```js
{ src: "imagens/7ano/minha_foto.jpg", name: "Título", caption: "Legenda opcional" }
```

## Publicar no GitHub Pages
1) Crie um repositório e envie tudo
2) Settings → Pages
3) Branch: `main` e pasta: `/ (root)`
4) Salve e use a URL gerada


## Erros comuns (quando "não aparece nada")
1) Você clicou em "Liberar turma" sem antes escolher a turma no menu.
2) As imagens NÃO estão nas pastas certas (ex.: `imagens/7ano/`).
3) No GitHub Pages, nomes de arquivos são *sensíveis a maiúsculas/minúsculas*.
   Ex.: `Foto.jpg` é diferente de `foto.jpg`.
4) O caminho no `app.js` está diferente do nome real do arquivo.
