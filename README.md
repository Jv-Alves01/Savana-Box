# Savana Box

Página única de divulgação do Savana Box, em português, com apresentação do box, modalidades, horários filtráveis, planos e perguntas frequentes.

## Prévia local

Na pasta do projeto, execute `python -m http.server 4173 --directory dist` e abra http://localhost:4173.

## Conteúdo

- `dist/index.html`: página de divulgação e seus textos.
- `dist/styles.css`: identidade visual responsiva.
- `dist/app.js`: grade de horários, filtros e menu móvel.

A pasta `dist` contém somente a página pública e os arquivos necessários para seu funcionamento. A estrutura de login, usuários, área do aluno, administração, mensalidades e publicação de treinos e avisos foi removida, junto com os arquivos de auditoria específicos do antigo protótipo.

## Conteúdo a completar

Pendentes de dados reais: valores dos planos, endereço, contatos e fotos do estabelecimento. A foto atual é ilustrativa, hospedada no Unsplash. As fontes são carregadas do Google Fonts.

Os horários foram transcritos das informações fornecidas pelo estabelecimento. Para alterar a grade, edite a constante `schedule` em `dist/app.js`.
A logo fornecida pelo box está em `dist/assets/savana-box-logo.png` e aparece no cabeçalho e no rodapé.
