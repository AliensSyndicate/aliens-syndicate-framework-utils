# Changelog

Todas as mudanças relevantes de `@aliens-syndicate/utils`. O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem [SemVer](https://semver.org/lang/pt-BR/).

## [0.1.1] — 2026-12-03

### Corrigido

- README: a tabela não diz mais que o pacote "ainda não foi publicado" no npm, e o CHANGELOG da 0.1.0 passa a ter a data. Nenhum recurso mudou: os 258 arquivos e os 1353 exemplos são os mesmos da 0.1.0.

## [0.1.0] — 2026-12-03

### Adicionado

- 227 validators: 202 documentos oficiais de 118 países (pessoais, fiscais e de empresa, mais o despachante `Document`), `Luhn`, `Verhoeff`, `Mod97`, `Iban` (89 países), `Bic`, `CardNumber`, `PostalCode` (os 249 países e territórios ISO mais Kosovo), `Phone` (248 territórios com DDI próprio e todos os códigos compartilhados), `Email`, `Url`, `PersonName`, `Username`, `Age`, `BirthDate`, `DateValue`, `TimeValue`, `DateRange`, `Integer`, `Decimal`, `Percentage`, `FileName`, `FileSize`, `Password` e `Pin`.
- 10 masks (a de documento com 73 formatos por país e tipo), 14 pipes e 7 directives.
- `docs/paises.md`: inventário por país (CEP, telefone, IBAN e documentos), gerado dos arquivos, com a razão de cada país que não tem validator de documento (usa os documentos de outro país, território britânico, sem população, ou formato não público).
- `docs/cobertura.md`, gerado dos arquivos, com o que cada recurso confere e os limites conhecidos.
