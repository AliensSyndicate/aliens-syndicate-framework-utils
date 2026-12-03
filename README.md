# @aliens-syndicate/utils

> **Pacote opcional do [Aliens Framework](https://github.com/AliensSyndicate/aliens-syndicate-framework-core).** Validators, Masks, Pipes e Directives prontos, escritos em Space.

| | |
|---|---|
| **Pacote npm** | `@aliens-syndicate/utils` (ainda não publicado) |
| **Repositório** | [`aliens-syndicate-framework-utils`](https://github.com/AliensSyndicate/aliens-syndicate-framework-utils) |
| **Versão** | 0.1.0 |
| **Licença** | MIT (arquivo [LICENSE](LICENSE)) |
| **Requer** | Node.js >=22.13 e um projeto Aliens |
| **Depende de** | nenhum outro pacote. Não há dependências obrigatórias. |
| **Compatível com o Core** | uma versão do `@aliens-syndicate/core` que leia `.mask`, `.validator`, `.pipe` e `.directive` (a faixa será fixada na primeira publicação) |

## O que traz

Cada recurso é **um arquivo Space** em `resources/`, escrito do mesmo jeito que um arquivo do seu projeto. O nome do arquivo é o identificador (`BrCpf.validator` declara `Validator BrCpf:`) e o tipo vem da extensão, não da pasta.

| Categoria | O que é | Exemplos |
|---|---|---|
| **Validators** | dizem se um valor tem a forma certa | documentos oficiais de vários países (`BrCpf`, `BrCnpj`, `DeSteuerId`, `Document` por país e tipo), `Iban`, `Bic`, `CardNumber`, `PostalCode`, `Phone`, `Email`, `Url`, datas, números, arquivos, senha |
| **Masks** | formatam o texto enquanto se digita | `Document`, `PostalCode`, `Phone`, `Card`, `Iban`, datas e hora |
| **Pipes** | transformam um valor para exibição | `FormatNumber`, `FormatCurrency`, `FormatDate`, `Slug`, `Truncate`, `Bytes`, `MaskCard` |
| **Directives** | ligam um comportamento a um elemento | `InputMask`, `InputFilter`, `Focus`, `ClickOutside`, `Visible`, `Copy`, `Keyboard` |

A lista completa, com o que cada validador de fato confere e os limites conhecidos, está em [docs/cobertura.md](docs/cobertura.md). O inventário país a país (CEP, telefone, IBAN e documentos) está em [docs/paises.md](docs/paises.md): `PostalCode` e `Phone` cobrem todos os países e territórios da lista ISO 3166-1; os documentos (pessoais, fiscais e de empresa) cobrem 118 países, e os outros 132 estão classificados em `docs/paises.md` (usam os documentos de outro país, território britânico, sem população, ou formato não público), e um país ou documento sem regra responde *não suportado*, nunca *válido*.

## O que validar significa

**Validar nunca prova identidade, existência, titularidade nem regularidade.** Um CPF válido aqui tem os dígitos coerentes; não diz que a pessoa existe nem que o CPF está regular. País ou tipo sem regra é *não suportado*: nunca vale como válido e nunca cai na regra de outro país.

Os algoritmos têm dados e regras **próprios**: nenhuma biblioteca de terceiros é instalada nem embutida. Bibliotecas de referência foram usadas apenas como oráculo na verificação, fora do pacote.

Segurança: nenhuma regra usa expressão regular com repetições aninhadas (sem risco de ReDoS), nenhuma regra baixa ou consulta algo da rede e nenhum validador registra o valor recebido.

## Instalação opcional

O Core **não** instala este pacote. Declare no `.config` e instale:

```sh
npm install @aliens-syndicate/utils
```

```
dependencies:
   utils:
      @aliens-syndicate/utils: 0.1.0
```

Com o pacote declarado, o build lê os arquivos de `resources/` junto com os do projeto. Um arquivo do projeto com o mesmo nome e tipo que um do pacote é um erro (SPC-3214): os recursos do pacote não são sobrescritos, só estendidos.

## Verificar os exemplos

Cada recurso traz exemplos na seção `expect:` do próprio arquivo. O Core os executa:

```sh
npm test
```

O `npm test` usa o `tools/resource-test.mjs` do Core (pasta vizinha `../aliens-syndicate-framework`, ou a indicada em `ALIENS_CORE`).

## Estado desta versão

- Os recursos são lidos e verificados pelo build do Core, e os exemplos passam no executor de exemplos do Core.
- **Ainda não** há uso direto de um recurso em `.markup`, `.logic` ou `.form` (por nome, sem import): isso é trabalho do Core e do Forms, fora deste repositório.
- Directives não têm teste automatizado aqui, porque dependem de um navegador.

Sobre este repositório: [CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) · [CHANGELOG.md](CHANGELOG.md).
