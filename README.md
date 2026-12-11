# Diário de Yoga

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web. Eu criei este diário para quem pratica: você anota a prática que fez, quanto tempo durou e o que quer lembrar. Ele é diferente do meu Planner de Aulas de Yoga, que é a ferramenta de trabalho do instrutor com turmas e horários.

## Preço

* Português: a partir de R$ 39,90.
* Inglês: from US$ 8.
* Espanhol: desde 7 €.

## O que eu entrego

* Data, duração, tipo anotado por você, onde e com quem.
* O que você praticou e como se sentiu, sempre com as suas palavras.
* Práticas e minutos da semana e do total, sem meta imposta e sem biblioteca de posturas.
* Busca, edição, exclusão, CSV e impressão ou PDF pelo navegador.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Este produto é somente o diário do praticante. Ele não ensina posturas, não substitui instrutor qualificado nem orientação médica, e eu não prometo saúde, cura ou resultado corporal. O Planner de Aulas de Yoga é outro produto, feito para o instrutor organizar turmas.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado, sem criptografia própria. Não há conta, servidor de dados, rastreador ou sincronização. Quem usa o aparelho desbloqueado pode ler os registros. Limpar os dados do navegador apaga os registros. O CSV é texto puro, sem senha, e serve como cópia manual privada.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
