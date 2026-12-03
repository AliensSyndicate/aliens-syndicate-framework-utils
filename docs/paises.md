# Inventário por país

Gerado dos arquivos de `resources/`. Cada linha é um país ou território da lista ISO 3166-1 alpha-2 (249) mais Kosovo (`XK`, código de uso comum, fora da lista ISO).

| Recurso | Cobertura |
|---|---|
| `PostalCode` | 250 de 250: 183 com formato e 67 sem código postal |
| `Phone` | 248 de 250 (Bouvet e Terras Austrais Francesas não têm plano de numeração) |
| `Iban` | 89 países, conforme as estruturas do registro SWIFT usadas na V1 (um país que o registro adicionar depois fica *não suportado* até entrar aqui) |
| Documentos (pessoais, fiscais e de empresa) | 118 de 250 países, 202 validators |

**O que a cobertura não diz.** `PostalCode` e `Phone` só conferem a *forma* (formato e comprimento); nenhum dos dois sabe se o código ou o número existe. As tabelas foram escritas dos formatos públicos de cada operador, **sem oráculo independente** (os documentos, ao contrário, foram cruzados com o `python-stdnum` onde ele cobre). Um país ou documento que não está aqui responde *não suportado*, nunca *válido*. Documentos de **todos** os países não existem nesta versão: 118 países têm ao menos um validador (documento pessoal, número fiscal ou de empresa) e 132 não têm nenhum, classificados abaixo (usam documentos de outro país, território britânico, sem população, ou formato não público): documento só entra com algoritmo público verificável ou formato publicado pelo emissor, que não se inventa.

## Países sem validator de documento

Nenhum destes responde *válido*: `Document` devolve *não suportado*, e não há alternativa para outro país. Quem precisa de um deles pode usar o validador do país indicado, quando o emissor é o mesmo, ou criar o próprio com os tipos de `.validator` do framework.

### Usam os documentos de outro país (25)

- AS Samoa Americana, GU Guam, MP Ilhas Marianas do Norte, PR Porto Rico, UM Ilhas Menores Distantes dos EUA, VI Ilhas Virgens Americanas: território dos EUA: os residentes usam os documentos dos EUA (`US`).
- BL São Bartolomeu, MF São Martinho, GP Guadalupe, MQ Martinica, GF Guiana Francesa, RE Reunião, YT Mayotte, PM São Pedro e Miquelão, NC Nova Caledônia, PF Polinésia Francesa, WF Wallis e Futuna: coletividade francesa: os residentes usam os documentos da França (`FR`).
- BQ Países Baixos Caribenhos: município especial dos Países Baixos: usa os documentos dos Países Baixos (`NL`).
- GL Groenlândia: país constituinte da Dinamarca: usa o número CPR dinamarquês (`DK`).
- AX Ilhas Aland: região autônoma da Finlândia: usa a identificação finlandesa (`FI`).
- SJ Svalbard e Jan Mayen: território norueguês: usa a identificação norueguesa (`NO`).
- CC Ilhas Cocos (Keeling), CX Ilha Christmas, NF Ilha Norfolk: território australiano: usa os documentos da Austrália (`AU`).
- EH Saara Ocidental: território disputado, sem emissor reconhecido por todos; Marrocos administra a maior parte (`MA`).

### Territórios e dependências britânicos (13)

AI Anguila, BM Bermudas, FK Ilhas Malvinas, GG Guernsey, GI Gibraltar, IM Ilha de Man, JE Jersey, KY Ilhas Cayman, MS Montserrat, PN Ilhas Pitcairn, SH Santa Helena, TC Ilhas Turcas e Caicos, VG Ilhas Virgens Britânicas.

### Sem população permanente (6)

AQ Antártida, BV Ilha Bouvet, GS Ilhas Geórgia do Sul e Sandwich do Sul, HM Ilhas Heard e McDonald, IO Território Britânico do Oceano Índico, TF Territórios Franceses do Sul.

### Têm documento, mas o formato ou o algoritmo não é público ou não pôde ser confirmado (88)

AF Afeganistão, AG Antígua e Barbuda, AM Armênia, AW Aruba, BB Barbados, BF Burquina Faso, BI Burundi, BJ Benin, BN Brunei, BO Bolívia, BS Bahamas, BT Butão, BZ Belize, CD Congo - Kinshasa, CF República Centro-Africana, CG República do Congo, CI Costa do Marfim, CK Ilhas Cook, CM Camarões, CV Cabo Verde, CW Curaçao, DJ Djibuti, DM Dominica, ER Eritreia, ET Etiópia, FJ Fiji, FM Micronésia, GA Gabão, GD Granada, GM Gâmbia, GQ Guiné Equatorial, GW Guiné-Bissau, GY Guiana, HT Haiti, KH Camboja, KI Quiribati, KM Comores, KN São Cristóvão e Névis, KP Coreia do Norte, LA Laos, LB Líbano, LC Santa Lúcia, LR Libéria, LS Lesoto, MG Madagascar, MH Ilhas Marshall, ML Mali, MM Mianmar (Birmânia), MN Mongólia, MO Macau, RAE da China, MR Mauritânia, MV Maldivas, MW Malaui, NE Níger, NP Nepal, NR Nauru, NU Niue, OM Omã, PG Papua-Nova Guiné, PS Territórios palestinos, PW Palau, SB Ilhas Salomão, SC Seicheles, SD Sudão, SL Serra Leoa, SO Somália, SR Suriname, SS Sudão do Sul, ST São Tomé e Príncipe, SX Sint Maarten, SY Síria, SZ Essuatíni, TD Chade, TG Togo, TJ Tadjiquistão, TK Tokelau, TL Timor-Leste, TM Turcomenistão, TO Tonga, TT Trinidad e Tobago, TV Tuvalu, UG Uganda, VA Cidade do Vaticano, VC São Vicente e Granadinas, VU Vanuatu, WS Samoa, YE Iêmen, XK Kosovo.


## Tabela completa

| ISO | País | CEP | Telefone | IBAN | Documentos |
|---|---|---|---|---|---|
| AD | Andorra | formato | +376 | sim | AdNrt |
| AE | Emirados Árabes Unidos | sem CEP | +971 | sim | AeEmiratesId |
| AF | Afeganistão | formato | +93 | — | sem validator (formato não público) |
| AG | Antígua e Barbuda | sem CEP | +1 (área 268) | — | sem validator (formato não público) |
| AI | Anguila | formato | +1 (área 264) | — | sem validator (território britânico) |
| AL | Albânia | formato | +355 | sim | AlNid |
| AM | Armênia | formato | +374 | — | sem validator (formato não público) |
| AO | Angola | sem CEP | +244 | — | AoBi |
| AQ | Antártida | formato | +672 | — | sem validator (sem população) |
| AR | Argentina | formato | +54 | — | ArCuil, ArCuit, ArDni |
| AS | Samoa Americana | formato | +1 (área 684) | — | sem validator (ver `US`) |
| AT | Áustria | formato | +43 | sim | AtTin, AtUid |
| AU | Austrália | formato | +61 | — | AuAbn, AuAcn, AuTfn |
| AW | Aruba | sem CEP | +297 | — | sem validator (formato não público) |
| AX | Ilhas Aland | formato | +358 (área 18) | — | sem validator (ver `FI`) |
| AZ | Azerbaijão | formato | +994 | sim | AzFin, AzVoen |
| BA | Bósnia e Herzegovina | formato | +387 | sim | BaJmbg |
| BB | Barbados | formato | +1 (área 246) | — | sem validator (formato não público) |
| BD | Bangladesh | formato | +880 | — | BdNid |
| BE | Bélgica | formato | +32 | sim | BeRrn, BeVat |
| BF | Burquina Faso | sem CEP | +226 | — | sem validator (formato não público) |
| BG | Bulgária | formato | +359 | sim | BgEgn, BgPnf, BgVat |
| BH | Barein | formato | +973 | sim | BhCpr |
| BI | Burundi | sem CEP | +257 | sim | sem validator (formato não público) |
| BJ | Benin | sem CEP | +229 | — | sem validator (formato não público) |
| BL | São Bartolomeu | formato | +590 | — | sem validator (ver `FR`) |
| BM | Bermudas | formato | +1 (área 441) | — | sem validator (território britânico) |
| BN | Brunei | formato | +673 | — | sem validator (formato não público) |
| BO | Bolívia | sem CEP | +591 | — | sem validator (formato não público) |
| BQ | Países Baixos Caribenhos | sem CEP | +599 (área 3, 4, 7) | — | sem validator (ver `NL`) |
| BR | Brasil | formato | +55 | sim | BrCin, BrCnh, BrCnpj, BrCpf, BrCtps, BrPis, BrRg |
| BS | Bahamas | sem CEP | +1 (área 242) | — | sem validator (formato não público) |
| BT | Butão | formato | +975 | — | sem validator (formato não público) |
| BV | Ilha Bouvet | sem CEP | — | — | sem validator (sem população) |
| BW | Botsuana | sem CEP | +267 | — | BwOmang |
| BY | Bielorrússia | formato | +375 | sim | ByPersonalNumber, ByUnp |
| BZ | Belize | sem CEP | +501 | — | sem validator (formato não público) |
| CA | Canadá | formato | +1 | — | CaBn, CaDriverLicense, CaSin |
| CC | Ilhas Cocos (Keeling) | formato | +61 (área 89162) | — | sem validator (ver `AU`) |
| CD | Congo - Kinshasa | sem CEP | +243 | — | sem validator (formato não público) |
| CF | República Centro-Africana | sem CEP | +236 | — | sem validator (formato não público) |
| CG | República do Congo | sem CEP | +242 | — | sem validator (formato não público) |
| CH | Suíça | formato | +41 | sim | ChAhv, ChUid |
| CI | Costa do Marfim | sem CEP | +225 | — | sem validator (formato não público) |
| CK | Ilhas Cook | sem CEP | +682 | — | sem validator (formato não público) |
| CL | Chile | formato | +56 | — | ClRun, ClRut |
| CM | Camarões | sem CEP | +237 | — | sem validator (formato não público) |
| CN | China | formato | +86 | — | CnResidentId, CnUscc |
| CO | Colômbia | formato | +57 | — | CoCedula, CoNit |
| CR | Costa Rica | formato | +506 | sim | CrCpf, CrCpj |
| CU | Cuba | formato | +53 | — | CuNi |
| CV | Cabo Verde | formato | +238 | — | sem validator (formato não público) |
| CW | Curaçao | sem CEP | +599 (área 9) | — | sem validator (formato não público) |
| CX | Ilha Christmas | formato | +61 (área 89164) | — | sem validator (ver `AU`) |
| CY | Chipre | formato | +357 | sim | CyVat |
| CZ | Tchéquia | formato | +420 | sim | CzDic, CzRc |
| DE | Alemanha | formato | +49 | sim | DeSteuerId, DeVat |
| DJ | Djibuti | sem CEP | +253 | sim | sem validator (formato não público) |
| DK | Dinamarca | formato | +45 | sim | DkCpr, DkCvr |
| DM | Dominica | sem CEP | +1 (área 767) | — | sem validator (formato não público) |
| DO | República Dominicana | formato | +1 (área 809, 829, 849) | sim | DoCedula, DoRnc |
| DZ | Argélia | formato | +213 | — | DzNif |
| EC | Equador | formato | +593 | — | EcCi, EcRuc |
| EE | Estônia | formato | +372 | sim | EeIk, EeKmkr, EeRegistrikood |
| EG | Egito | formato | +20 | sim | EgNationalId, EgTn |
| EH | Saara Ocidental | formato | +212 (área 5288, 5289) | — | sem validator (ver `MA`) |
| ER | Eritreia | sem CEP | +291 | — | sem validator (formato não público) |
| ES | Espanha | formato | +34 | sim | EsCif, EsDni, EsNie, EsNif |
| ET | Etiópia | formato | +251 | — | sem validator (formato não público) |
| FI | Finlândia | formato | +358 | sim | FiAlv, FiHetu |
| FJ | Fiji | sem CEP | +679 | — | sem validator (formato não público) |
| FK | Ilhas Malvinas | formato | +500 | sim | sem validator (território britânico) |
| FM | Micronésia | formato | +691 | — | sem validator (formato não público) |
| FO | Ilhas Faroé | formato | +298 | sim | FoVn |
| FR | França | formato | +33 | sim | FrNir, FrSiren, FrSiret, FrTva |
| GA | Gabão | sem CEP | +241 | — | sem validator (formato não público) |
| GB | Reino Unido | formato | +44 | sim | GbNhs, GbNino, GbUtr, GbVat |
| GD | Granada | sem CEP | +1 (área 473) | — | sem validator (formato não público) |
| GE | Geórgia | formato | +995 | sim | GePersonalNumber |
| GF | Guiana Francesa | formato | +594 | — | sem validator (ver `FR`) |
| GG | Guernsey | formato | +44 (área 1481, 7781, 7839, 7911) | — | sem validator (território britânico) |
| GH | Gana | sem CEP | +233 | — | GhCard, GhTin |
| GI | Gibraltar | formato | +350 | sim | sem validator (território britânico) |
| GL | Groenlândia | formato | +299 | sim | sem validator (ver `DK`) |
| GM | Gâmbia | sem CEP | +220 | — | sem validator (formato não público) |
| GN | Guiné | formato | +224 | — | GnNifp |
| GP | Guadalupe | formato | +590 | — | sem validator (ver `FR`) |
| GQ | Guiné Equatorial | sem CEP | +240 | — | sem validator (formato não público) |
| GR | Grécia | formato | +30 | sim | GrAmka, GrVat |
| GS | Ilhas Geórgia do Sul e Sandwich do Sul | formato | +500 | — | sem validator (sem população) |
| GT | Guatemala | formato | +502 | sim | GtNit |
| GU | Guam | formato | +1 (área 671) | — | sem validator (ver `US`) |
| GW | Guiné-Bissau | formato | +245 | — | sem validator (formato não público) |
| GY | Guiana | sem CEP | +592 | — | sem validator (formato não público) |
| HK | Hong Kong, RAE da China | sem CEP | +852 | — | HkId |
| HM | Ilhas Heard e McDonald | formato | +672 | — | sem validator (sem população) |
| HN | Honduras | formato | +504 | sim | HnDni |
| HR | Croácia | formato | +385 | sim | HrOib |
| HT | Haiti | formato | +509 | — | sem validator (formato não público) |
| HU | Hungria | formato | +36 | sim | HuAnum |
| ID | Indonésia | formato | +62 | — | IdNik |
| IE | Irlanda | formato | +353 | sim | IePps, IeVat |
| IL | Israel | formato | +972 | sim | IlHp, IlTeudatZehut |
| IM | Ilha de Man | formato | +44 (área 1624, 7524, 7624, 7924) | — | sem validator (território britânico) |
| IN | Índia | formato | +91 | — | InAadhaar, InPan |
| IO | Território Britânico do Oceano Índico | formato | +246 | — | sem validator (sem população) |
| IQ | Iraque | formato | +964 | sim | IqNationalId |
| IR | Irã | formato | +98 | — | IrNationalId |
| IS | Islândia | formato | +354 | sim | IsKennitala |
| IT | Itália | formato | +39 | sim | ItCodiceFiscale, ItIva |
| JE | Jersey | formato | +44 (área 1534, 7509, 7700, 7797, 7829, 7937) | — | sem validator (território britânico) |
| JM | Jamaica | sem CEP | +1 (área 876, 658) | — | JmTrn |
| JO | Jordânia | formato | +962 | sim | JoNationalNumber |
| JP | Japão | formato | +81 | — | JpMyNumber |
| KE | Quênia | formato | +254 | — | KeNationalId, KePin |
| KG | Quirguistão | formato | +996 | — | KgPin |
| KH | Camboja | formato | +855 | — | sem validator (formato não público) |
| KI | Quiribati | sem CEP | +686 | — | sem validator (formato não público) |
| KM | Comores | sem CEP | +269 | — | sem validator (formato não público) |
| KN | São Cristóvão e Névis | sem CEP | +1 (área 869) | — | sem validator (formato não público) |
| KP | Coreia do Norte | sem CEP | +850 | — | sem validator (formato não público) |
| KR | Coreia do Sul | formato | +82 | — | KrRrn |
| KW | Kuwait | formato | +965 | sim | KwCivilId |
| KY | Ilhas Cayman | formato | +1 (área 345) | — | sem validator (território britânico) |
| KZ | Cazaquistão | formato | +7 (área 6, 7) | sim | KzIin |
| LA | Laos | formato | +856 | — | sem validator (formato não público) |
| LB | Líbano | formato | +961 | sim | sem validator (formato não público) |
| LC | Santa Lúcia | formato | +1 (área 758) | sim | sem validator (formato não público) |
| LI | Liechtenstein | formato | +423 | sim | LiPeid |
| LK | Sri Lanka | formato | +94 | — | LkNic |
| LR | Libéria | formato | +231 | — | sem validator (formato não público) |
| LS | Lesoto | formato | +266 | — | sem validator (formato não público) |
| LT | Lituânia | formato | +370 | sim | LtAsmens, LtPvm |
| LU | Luxemburgo | formato | +352 | sim | LuNationalId, LuTva |
| LV | Letônia | formato | +371 | sim | LvPvn |
| LY | Líbia | sem CEP | +218 | sim | LyNationalId |
| MA | Marrocos | formato | +212 | — | MaCin, MaIce |
| MC | Mônaco | formato | +377 | sim | McTva |
| MD | Moldávia | formato | +373 | sim | MdIdno |
| ME | Montenegro | formato | +382 | sim | MeJmbg, MePib |
| MF | São Martinho | formato | +590 | — | sem validator (ver `FR`) |
| MG | Madagascar | formato | +261 | — | sem validator (formato não público) |
| MH | Ilhas Marshall | formato | +692 | — | sem validator (formato não público) |
| MK | Macedônia do Norte | formato | +389 | sim | MkEdb, MkEmbg |
| ML | Mali | sem CEP | +223 | — | sem validator (formato não público) |
| MM | Mianmar (Birmânia) | formato | +95 | — | sem validator (formato não público) |
| MN | Mongólia | formato | +976 | sim | sem validator (formato não público) |
| MO | Macau, RAE da China | sem CEP | +853 | — | sem validator (formato não público) |
| MP | Ilhas Marianas do Norte | formato | +1 (área 670) | — | sem validator (ver `US`) |
| MQ | Martinica | formato | +596 | — | sem validator (ver `FR`) |
| MR | Mauritânia | sem CEP | +222 | sim | sem validator (formato não público) |
| MS | Montserrat | formato | +1 (área 664) | — | sem validator (território britânico) |
| MT | Malta | formato | +356 | sim | MtId, MtVat |
| MU | Maurício | formato | +230 | sim | MuNid |
| MV | Maldivas | formato | +960 | — | sem validator (formato não público) |
| MW | Malaui | sem CEP | +265 | — | sem validator (formato não público) |
| MX | México | formato | +52 | — | MxCurp, MxRfc |
| MY | Malásia | formato | +60 | — | MyNric |
| MZ | Moçambique | formato | +258 | — | MzNuit |
| NA | Namíbia | sem CEP | +264 | — | NaId |
| NC | Nova Caledônia | formato | +687 | — | sem validator (ver `FR`) |
| NE | Níger | formato | +227 | — | sem validator (formato não público) |
| NF | Ilha Norfolk | formato | +672 | — | sem validator (ver `AU`) |
| NG | Nigéria | formato | +234 | — | NgNin |
| NI | Nicarágua | formato | +505 | sim | NiCedula |
| NL | Países Baixos | formato | +31 | sim | NlBsn, NlBtw, NlIdentiteitskaartnummer, NlOnderwijsnummer |
| NO | Noruega | formato | +47 | sim | NoFodselsnummer, NoMva, NoOrgnr |
| NP | Nepal | formato | +977 | — | sem validator (formato não público) |
| NR | Nauru | sem CEP | +674 | — | sem validator (formato não público) |
| NU | Niue | sem CEP | +683 | — | sem validator (formato não público) |
| NZ | Nova Zelândia | formato | +64 | — | NzIrd |
| OM | Omã | formato | +968 | sim | sem validator (formato não público) |
| PA | Panamá | formato | +507 | — | PaCedula |
| PE | Peru | formato | +51 | — | PeDni, PeRuc |
| PF | Polinésia Francesa | formato | +689 | — | sem validator (ver `FR`) |
| PG | Papua-Nova Guiné | formato | +675 | — | sem validator (formato não público) |
| PH | Filipinas | formato | +63 | — | PhPhilsys |
| PK | Paquistão | formato | +92 | sim | PkCnic |
| PL | Polônia | formato | +48 | sim | PlNip, PlPesel, PlRegon |
| PM | São Pedro e Miquelão | formato | +508 | — | sem validator (ver `FR`) |
| PN | Ilhas Pitcairn | formato | +64 | — | sem validator (território britânico) |
| PR | Porto Rico | formato | +1 (área 787, 939) | — | sem validator (ver `US`) |
| PS | Territórios palestinos | formato | +970 | sim | sem validator (formato não público) |
| PT | Portugal | formato | +351 | sim | PtCc, PtNif, PtNiss |
| PW | Palau | formato | +680 | — | sem validator (formato não público) |
| PY | Paraguai | formato | +595 | — | PyCi, PyRuc |
| QA | Catar | sem CEP | +974 | sim | QaQid |
| RE | Reunião | formato | +262 | — | sem validator (ver `FR`) |
| RO | Romênia | formato | +40 | sim | RoCnp, RoCui |
| RS | Sérvia | formato | +381 | sim | RsJmbg, RsPib |
| RU | Rússia | formato | +7 | sim | RuInn, RuOgrn |
| RW | Ruanda | sem CEP | +250 | — | RwNationalId |
| SA | Arábia Saudita | formato | +966 | sim | SaNationalId |
| SB | Ilhas Salomão | sem CEP | +677 | — | sem validator (formato não público) |
| SC | Seicheles | sem CEP | +248 | sim | sem validator (formato não público) |
| SD | Sudão | formato | +249 | sim | sem validator (formato não público) |
| SE | Suécia | formato | +46 | sim | SeOrgnr, SePersonnummer, SeVat |
| SG | Singapura | formato | +65 | — | SgNric |
| SH | Santa Helena | formato | +290 | — | sem validator (território britânico) |
| SI | Eslovênia | formato | +386 | sim | SiDdv, SiEmso |
| SJ | Svalbard e Jan Mayen | formato | +47 (área 79) | — | sem validator (ver `NO`) |
| SK | Eslováquia | formato | +421 | sim | SkDph, SkRc |
| SL | Serra Leoa | sem CEP | +232 | — | sem validator (formato não público) |
| SM | San Marino | formato | +378 | sim | SmCoe |
| SN | Senegal | formato | +221 | — | SnNinea |
| SO | Somália | sem CEP | +252 | sim | sem validator (formato não público) |
| SR | Suriname | sem CEP | +597 | — | sem validator (formato não público) |
| SS | Sudão do Sul | sem CEP | +211 | — | sem validator (formato não público) |
| ST | São Tomé e Príncipe | sem CEP | +239 | sim | sem validator (formato não público) |
| SV | El Salvador | formato | +503 | sim | SvDui, SvNit |
| SX | Sint Maarten | sem CEP | +1 (área 721) | — | sem validator (formato não público) |
| SY | Síria | sem CEP | +963 | — | sem validator (formato não público) |
| SZ | Essuatíni | formato | +268 | — | sem validator (formato não público) |
| TC | Ilhas Turcas e Caicos | formato | +1 (área 649) | — | sem validator (território britânico) |
| TD | Chade | sem CEP | +235 | — | sem validator (formato não público) |
| TF | Territórios Franceses do Sul | sem CEP | — | — | sem validator (sem população) |
| TG | Togo | sem CEP | +228 | — | sem validator (formato não público) |
| TH | Tailândia | formato | +66 | — | ThMoa, ThPin |
| TJ | Tadjiquistão | formato | +992 | — | sem validator (formato não público) |
| TK | Tokelau | sem CEP | +690 | — | sem validator (formato não público) |
| TL | Timor-Leste | sem CEP | +670 | sim | sem validator (formato não público) |
| TM | Turcomenistão | formato | +993 | — | sem validator (formato não público) |
| TN | Tunísia | formato | +216 | sim | TnCin, TnMf |
| TO | Tonga | sem CEP | +676 | — | sem validator (formato não público) |
| TR | Turquia | formato | +90 | sim | TrTcKimlik |
| TT | Trinidad e Tobago | formato | +1 (área 868) | — | sem validator (formato não público) |
| TV | Tuvalu | sem CEP | +688 | — | sem validator (formato não público) |
| TW | Taiwan | formato | +886 | — | TwNationalId, TwUbn |
| TZ | Tanzânia | formato | +255 | — | TzNida |
| UA | Ucrânia | formato | +380 | sim | UaEdrpou, UaRntrc |
| UG | Uganda | sem CEP | +256 | — | sem validator (formato não público) |
| UM | Ilhas Menores Distantes dos EUA | formato | +1 | — | sem validator (ver `US`) |
| US | Estados Unidos | formato | +1 | — | UsDriverLicense, UsEin, UsItin, UsSsn |
| UY | Uruguai | formato | +598 | — | UyCi, UyRut |
| UZ | Uzbequistão | formato | +998 | — | UzPinfl |
| VA | Cidade do Vaticano | formato | +39 (área 06698) | sim | sem validator (formato não público) |
| VC | São Vicente e Granadinas | formato | +1 (área 784) | — | sem validator (formato não público) |
| VE | Venezuela | formato | +58 | — | VeCedula, VeRif |
| VG | Ilhas Virgens Britânicas | formato | +1 (área 284) | sim | sem validator (território britânico) |
| VI | Ilhas Virgens Americanas | formato | +1 (área 340) | — | sem validator (ver `US`) |
| VN | Vietnã | formato | +84 | — | VnCitizenId, VnMst |
| VU | Vanuatu | sem CEP | +678 | — | sem validator (formato não público) |
| WF | Wallis e Futuna | formato | +681 | — | sem validator (ver `FR`) |
| WS | Samoa | sem CEP | +685 | — | sem validator (formato não público) |
| YE | Iêmen | sem CEP | +967 | sim | sem validator (formato não público) |
| YT | Mayotte | formato | +262 (área 269, 639) | — | sem validator (ver `FR`) |
| ZA | África do Sul | formato | +27 | — | ZaId |
| ZM | Zâmbia | formato | +260 | — | ZmNrc |
| ZW | Zimbábue | sem CEP | +263 | — | ZwNationalId |
| XK | Kosovo | formato | +383 | sim | sem validator (formato não público) |
