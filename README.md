# FioCerto - Calculadora de Precificação para Crochê

O FioCerto é uma aplicação web desenvolvida para auxiliar artesãs e profissionais do crochê na precificação de peças de forma simples, intuitiva e profissional.

A aplicação permite calcular:
- custo total da peça,
- mão de obra,
- lucro estimado,
- preço mínimo,
- preço ideal de venda,
- e gerar um PDF com o orçamento final.

O projeto foi desenvolvido com foco em:
- experiência do usuário,
- responsividade,
- componentização,
- clean code,
- e testes unitários.

---

# Preview

## Tela principal

<p align="center">
  <img src="./README-assets/home-desktop.png" width="900" />
</p>

## Continuação da interface

<p align="center">
  <img src="./README-assets/home-desktop2.png" width="900" />
</p>

## PDF gerado automaticamente

<p align="center">
  <img src="./README-assets/pdf-preview.png" width="700" />
</p>

---

# Funcionalidades

- Precificação automática de peças de crochê
- Cálculo de mão de obra
- Definição de margem de lucro
- Cálculo de preço mínimo
- Geração de PDF do orçamento
- Layout responsivo
- Interface moderna inspirada em aplicações artesanais
- Tratamento de valores inválidos
- Testes unitários da regra de negócio

---

# Regra de negócio

A aplicação utiliza a seguinte lógica:

## Mão de obra

```txt
mão de obra = horas trabalhadas × valor da hora
```

## Custo total

```txt
custo total = fio + embalagem + mão de obra
```

## Preço mínimo

```txt
preço mínimo = custo total
```

## Lucro

```txt
lucro = custo total × margem de lucro
```

## Preço final

```txt
preço final = custo total + lucro
```

---

# Tecnologias utilizadas

- React
- TypeScript
- Vite
- Sass Modules
- jsPDF
- Vitest
- Testing Library

---

# Estrutura do projeto

```txt
src/
 ├── components/
 ├── pages/
 ├── services/
 ├── styles/
 ├── types/
 ├── utils/
 └── tests/
```

---

# Executando localmente

## Instalar dependências

```bash
npm install
```

## Executar aplicação

```bash
npm run dev
```

A aplicação ficará disponível em:

```txt
http://localhost:5173
```

---

# Testes unitários

Executar testes:

```bash
npm run test
```

Executar cobertura:

```bash
npm run test -- --coverage
```

Os testes cobrem:
- cálculos principais,
- arredondamentos,
- valores negativos,
- NaN,
- Infinity,
- margens elevadas,
- e edge cases da regra de negócio.

---

# Build de produção

```bash
npm run build
```

Os arquivos finais serão gerados em:

```txt
dist/
```

---

# Geração de PDF

Após o cálculo da peça, a aplicação permite gerar automaticamente um PDF contendo:
- nome da peça,
- custos,
- mão de obra,
- lucro,
- preço mínimo,
- preço ideal de venda.

---

# Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de:
- praticar arquitetura frontend moderna,
- aplicar boas práticas de desenvolvimento,
- implementar testes unitários,
- criar uma experiência visual agradável,
- e desenvolver uma solução útil para artesãs e pequenos negócios.

---

# Responsividade

A aplicação foi desenvolvida com abordagem responsiva e funciona em:
- celulares,
- tablets,
- notebooks,
- desktops.

---

# Melhorias futuras

- Histórico de orçamentos
- Salvamento em nuvem
- Login de usuário
- Exportação em imagem
- Dark mode
- Custos adicionais (frete, taxa de cartão, marketplaces)
- Integração com backend

---

# Desenvolvido por

Marcelle Santos