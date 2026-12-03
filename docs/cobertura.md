# Cobertura do @aliens-syndicate/utils

Gerado a partir dos arquivos de `resources/`: cada linha é um arquivo Space que o Core lê e cujos exemplos (`expect:`) são executados na CI.

**Validar nunca prova identidade, existência, titularidade nem regularidade.** Um documento "válido" aqui tem o formato e, quando existe, o dígito verificador publicados. Um país ou tipo sem regra é *não suportado*: nunca vale como válido e nunca cai na regra de outro país.

## Totais

- Documentos oficiais: 202 validadores (mais o despachante `Document`, que escolhe o validador por país e tipo)
- Outros validadores: 24
- Máscaras: 10
- Pipes: 14
- Directives: 7

## Documentos oficiais

Nome do validador: país (ISO 3166-1 alfa-2, com a inicial maiúscula) mais o tipo em PascalCase. `BrCin` e `BrCtps` (CTPS digital) reutilizam o validador `BrCpf`, porque o número é o CPF.

| Recurso | Verifica | Exemplos | Arquivo |
|---|---|---|---|
| `AdNrt` | estrutural | 5 | `resources/validators/documents/ad/AdNrt.validator` |
| `AeEmiratesId` | dígito verificador | 5 | `resources/validators/documents/ae/AeEmiratesId.validator` |
| `AlNid` | formato | 3 | `resources/validators/documents/al/AlNid.validator` |
| `AoBi` | formato | 3 | `resources/validators/documents/ao/AoBi.validator` |
| `ArCuil` | dígito verificador | 3 | `resources/validators/documents/ar/ArCuil.validator` |
| `ArCuit` | dígito verificador | 5 | `resources/validators/documents/ar/ArCuit.validator` |
| `ArDni` | formato | 3 | `resources/validators/documents/ar/ArDni.validator` |
| `AtTin` | dígito verificador | 5 | `resources/validators/documents/at/AtTin.validator` |
| `AtUid` | dígito verificador | 5 | `resources/validators/documents/at/AtUid.validator` |
| `AuAbn` | dígito verificador | 5 | `resources/validators/documents/au/AuAbn.validator` |
| `AuAcn` | dígito verificador | 5 | `resources/validators/documents/au/AuAcn.validator` |
| `AuTfn` | dígito verificador | 5 | `resources/validators/documents/au/AuTfn.validator` |
| `AzFin` | formato | 3 | `resources/validators/documents/az/AzFin.validator` |
| `AzVoen` | dígito verificador | 5 | `resources/validators/documents/az/AzVoen.validator` |
| `BaJmbg` | dígito verificador | 5 | `resources/validators/documents/ba/BaJmbg.validator` |
| `BdNid` | formato | 4 | `resources/validators/documents/bd/BdNid.validator` |
| `BeRrn` | dígito verificador | 5 | `resources/validators/documents/be/BeRrn.validator` |
| `BeVat` | dígito verificador | 5 | `resources/validators/documents/be/BeVat.validator` |
| `BgEgn` | dígito verificador | 5 | `resources/validators/documents/bg/BgEgn.validator` |
| `BgPnf` | dígito verificador | 5 | `resources/validators/documents/bg/BgPnf.validator` |
| `BgVat` | dígito verificador | 5 | `resources/validators/documents/bg/BgVat.validator` |
| `BhCpr` | estrutural | 4 | `resources/validators/documents/bh/BhCpr.validator` |
| `BrCin` | dígito verificador (reaproveita outro validador) | 2 | `resources/validators/documents/br/BrCin.validator` |
| `BrCnh` | dígito verificador | 3 | `resources/validators/documents/br/BrCnh.validator` |
| `BrCnpj` | dígito verificador | 5 | `resources/validators/documents/br/BrCnpj.validator` |
| `BrCpf` | dígito verificador | 5 | `resources/validators/documents/br/BrCpf.validator` |
| `BrCtps` | dígito verificador (reaproveita outro validador) | 2 | `resources/validators/documents/br/BrCtps.validator` |
| `BrPis` | dígito verificador | 3 | `resources/validators/documents/br/BrPis.validator` |
| `BrRg` | estrutural | 3 | `resources/validators/documents/br/BrRg.validator` |
| `BwOmang` | estrutural | 4 | `resources/validators/documents/bw/BwOmang.validator` |
| `ByPersonalNumber` | estrutural | 4 | `resources/validators/documents/by/ByPersonalNumber.validator` |
| `ByUnp` | dígito verificador | 5 | `resources/validators/documents/by/ByUnp.validator` |
| `CaBn` | dígito verificador | 5 | `resources/validators/documents/ca/CaBn.validator` |
| `CaDriverLicense` | formato | 4 | `resources/validators/documents/ca/CaDriverLicense.validator` |
| `CaSin` | dígito verificador | 5 | `resources/validators/documents/ca/CaSin.validator` |
| `ChAhv` | dígito verificador | 5 | `resources/validators/documents/ch/ChAhv.validator` |
| `ChUid` | dígito verificador | 5 | `resources/validators/documents/ch/ChUid.validator` |
| `ClRun` | dígito verificador (reaproveita outro validador) | 2 | `resources/validators/documents/cl/ClRun.validator` |
| `ClRut` | dígito verificador | 5 | `resources/validators/documents/cl/ClRut.validator` |
| `CnResidentId` | dígito verificador | 4 | `resources/validators/documents/cn/CnResidentId.validator` |
| `CnUscc` | dígito verificador | 5 | `resources/validators/documents/cn/CnUscc.validator` |
| `CoCedula` | formato | 2 | `resources/validators/documents/co/CoCedula.validator` |
| `CoNit` | dígito verificador | 5 | `resources/validators/documents/co/CoNit.validator` |
| `CrCpf` | estrutural | 3 | `resources/validators/documents/cr/CrCpf.validator` |
| `CrCpj` | estrutural | 5 | `resources/validators/documents/cr/CrCpj.validator` |
| `CuNi` | estrutural | 5 | `resources/validators/documents/cu/CuNi.validator` |
| `CyVat` | dígito verificador | 5 | `resources/validators/documents/cy/CyVat.validator` |
| `CzDic` | dígito verificador | 5 | `resources/validators/documents/cz/CzDic.validator` |
| `CzRc` | dígito verificador | 5 | `resources/validators/documents/cz/CzRc.validator` |
| `DeSteuerId` | dígito verificador | 5 | `resources/validators/documents/de/DeSteuerId.validator` |
| `DeVat` | dígito verificador | 5 | `resources/validators/documents/de/DeVat.validator` |
| `DkCpr` | estrutural | 5 | `resources/validators/documents/dk/DkCpr.validator` |
| `DkCvr` | dígito verificador | 5 | `resources/validators/documents/dk/DkCvr.validator` |
| `DoCedula` | dígito verificador | 5 | `resources/validators/documents/do/DoCedula.validator` |
| `DoRnc` | dígito verificador | 5 | `resources/validators/documents/do/DoRnc.validator` |
| `DzNif` | formato | 3 | `resources/validators/documents/dz/DzNif.validator` |
| `EcCi` | dígito verificador | 5 | `resources/validators/documents/ec/EcCi.validator` |
| `EcRuc` | dígito verificador | 5 | `resources/validators/documents/ec/EcRuc.validator` |
| `EeIk` | dígito verificador | 5 | `resources/validators/documents/ee/EeIk.validator` |
| `EeKmkr` | dígito verificador | 5 | `resources/validators/documents/ee/EeKmkr.validator` |
| `EeRegistrikood` | dígito verificador | 5 | `resources/validators/documents/ee/EeRegistrikood.validator` |
| `EgNationalId` | estrutural | 5 | `resources/validators/documents/eg/EgNationalId.validator` |
| `EgTn` | formato | 3 | `resources/validators/documents/eg/EgTn.validator` |
| `EsCif` | dígito verificador | 5 | `resources/validators/documents/es/EsCif.validator` |
| `EsDni` | dígito verificador | 5 | `resources/validators/documents/es/EsDni.validator` |
| `EsNie` | dígito verificador | 5 | `resources/validators/documents/es/EsNie.validator` |
| `EsNif` | dígito verificador | 5 | `resources/validators/documents/es/EsNif.validator` |
| `FiAlv` | dígito verificador | 5 | `resources/validators/documents/fi/FiAlv.validator` |
| `FiHetu` | dígito verificador | 5 | `resources/validators/documents/fi/FiHetu.validator` |
| `FoVn` | formato | 3 | `resources/validators/documents/fo/FoVn.validator` |
| `FrNir` | dígito verificador | 5 | `resources/validators/documents/fr/FrNir.validator` |
| `FrSiren` | dígito verificador | 5 | `resources/validators/documents/fr/FrSiren.validator` |
| `FrSiret` | dígito verificador | 5 | `resources/validators/documents/fr/FrSiret.validator` |
| `FrTva` | dígito verificador | 5 | `resources/validators/documents/fr/FrTva.validator` |
| `GbNhs` | dígito verificador | 5 | `resources/validators/documents/gb/GbNhs.validator` |
| `GbNino` | estrutural | 4 | `resources/validators/documents/gb/GbNino.validator` |
| `GbUtr` | dígito verificador | 5 | `resources/validators/documents/gb/GbUtr.validator` |
| `GbVat` | dígito verificador | 5 | `resources/validators/documents/gb/GbVat.validator` |
| `GePersonalNumber` | formato | 3 | `resources/validators/documents/ge/GePersonalNumber.validator` |
| `GhCard` | formato | 4 | `resources/validators/documents/gh/GhCard.validator` |
| `GhTin` | dígito verificador | 5 | `resources/validators/documents/gh/GhTin.validator` |
| `GnNifp` | dígito verificador | 5 | `resources/validators/documents/gn/GnNifp.validator` |
| `GrAmka` | dígito verificador | 5 | `resources/validators/documents/gr/GrAmka.validator` |
| `GrVat` | dígito verificador | 5 | `resources/validators/documents/gr/GrVat.validator` |
| `GtNit` | dígito verificador | 5 | `resources/validators/documents/gt/GtNit.validator` |
| `HkId` | dígito verificador | 5 | `resources/validators/documents/hk/HkId.validator` |
| `HnDni` | estrutural | 4 | `resources/validators/documents/hn/HnDni.validator` |
| `HrOib` | dígito verificador | 5 | `resources/validators/documents/hr/HrOib.validator` |
| `HuAnum` | dígito verificador | 5 | `resources/validators/documents/hu/HuAnum.validator` |
| `IdNik` | estrutural | 4 | `resources/validators/documents/id/IdNik.validator` |
| `IePps` | dígito verificador | 5 | `resources/validators/documents/ie/IePps.validator` |
| `IeVat` | dígito verificador | 5 | `resources/validators/documents/ie/IeVat.validator` |
| `IlHp` | dígito verificador | 5 | `resources/validators/documents/il/IlHp.validator` |
| `IlTeudatZehut` | dígito verificador | 5 | `resources/validators/documents/il/IlTeudatZehut.validator` |
| `InAadhaar` | dígito verificador | 5 | `resources/validators/documents/in/InAadhaar.validator` |
| `InPan` | formato | 4 | `resources/validators/documents/in/InPan.validator` |
| `IqNationalId` | formato | 3 | `resources/validators/documents/iq/IqNationalId.validator` |
| `IrNationalId` | dígito verificador | 5 | `resources/validators/documents/ir/IrNationalId.validator` |
| `IsKennitala` | dígito verificador | 5 | `resources/validators/documents/is/IsKennitala.validator` |
| `ItCodiceFiscale` | dígito verificador | 5 | `resources/validators/documents/it/ItCodiceFiscale.validator` |
| `ItIva` | dígito verificador | 5 | `resources/validators/documents/it/ItIva.validator` |
| `JmTrn` | formato | 3 | `resources/validators/documents/jm/JmTrn.validator` |
| `JoNationalNumber` | formato | 3 | `resources/validators/documents/jo/JoNationalNumber.validator` |
| `JpMyNumber` | dígito verificador | 5 | `resources/validators/documents/jp/JpMyNumber.validator` |
| `KeNationalId` | formato | 3 | `resources/validators/documents/ke/KeNationalId.validator` |
| `KePin` | formato | 5 | `resources/validators/documents/ke/KePin.validator` |
| `KgPin` | formato | 3 | `resources/validators/documents/kg/KgPin.validator` |
| `KrRrn` | dígito verificador | 5 | `resources/validators/documents/kr/KrRrn.validator` |
| `KwCivilId` | estrutural | 4 | `resources/validators/documents/kw/KwCivilId.validator` |
| `KzIin` | dígito verificador | 5 | `resources/validators/documents/kz/KzIin.validator` |
| `LiPeid` | formato | 3 | `resources/validators/documents/li/LiPeid.validator` |
| `LkNic` | formato | 4 | `resources/validators/documents/lk/LkNic.validator` |
| `LtAsmens` | dígito verificador | 5 | `resources/validators/documents/lt/LtAsmens.validator` |
| `LtPvm` | dígito verificador | 5 | `resources/validators/documents/lt/LtPvm.validator` |
| `LuNationalId` | dígito verificador | 5 | `resources/validators/documents/lu/LuNationalId.validator` |
| `LuTva` | dígito verificador | 5 | `resources/validators/documents/lu/LuTva.validator` |
| `LvPvn` | dígito verificador | 5 | `resources/validators/documents/lv/LvPvn.validator` |
| `LyNationalId` | formato | 3 | `resources/validators/documents/ly/LyNationalId.validator` |
| `MaCin` | formato | 4 | `resources/validators/documents/ma/MaCin.validator` |
| `MaIce` | dígito verificador | 5 | `resources/validators/documents/ma/MaIce.validator` |
| `McTva` | dígito verificador | 5 | `resources/validators/documents/mc/McTva.validator` |
| `MdIdno` | dígito verificador | 5 | `resources/validators/documents/md/MdIdno.validator` |
| `MeJmbg` | dígito verificador | 5 | `resources/validators/documents/me/MeJmbg.validator` |
| `MePib` | dígito verificador | 5 | `resources/validators/documents/me/MePib.validator` |
| `MkEdb` | dígito verificador | 5 | `resources/validators/documents/mk/MkEdb.validator` |
| `MkEmbg` | dígito verificador | 5 | `resources/validators/documents/mk/MkEmbg.validator` |
| `MtId` | formato | 4 | `resources/validators/documents/mt/MtId.validator` |
| `MtVat` | dígito verificador | 5 | `resources/validators/documents/mt/MtVat.validator` |
| `MuNid` | dígito verificador | 5 | `resources/validators/documents/mu/MuNid.validator` |
| `MxCurp` | dígito verificador | 4 | `resources/validators/documents/mx/MxCurp.validator` |
| `MxRfc` | dígito verificador | 4 | `resources/validators/documents/mx/MxRfc.validator` |
| `MyNric` | estrutural | 5 | `resources/validators/documents/my/MyNric.validator` |
| `MzNuit` | dígito verificador | 5 | `resources/validators/documents/mz/MzNuit.validator` |
| `NaId` | estrutural | 4 | `resources/validators/documents/na/NaId.validator` |
| `NgNin` | formato | 3 | `resources/validators/documents/ng/NgNin.validator` |
| `NiCedula` | estrutural | 4 | `resources/validators/documents/ni/NiCedula.validator` |
| `NlBsn` | dígito verificador | 5 | `resources/validators/documents/nl/NlBsn.validator` |
| `NlBtw` | dígito verificador | 5 | `resources/validators/documents/nl/NlBtw.validator` |
| `NlIdentiteitskaartnummer` | estrutural | 5 | `resources/validators/documents/nl/NlIdentiteitskaartnummer.validator` |
| `NlOnderwijsnummer` | dígito verificador | 5 | `resources/validators/documents/nl/NlOnderwijsnummer.validator` |
| `NoFodselsnummer` | dígito verificador | 5 | `resources/validators/documents/no/NoFodselsnummer.validator` |
| `NoMva` | dígito verificador | 5 | `resources/validators/documents/no/NoMva.validator` |
| `NoOrgnr` | dígito verificador | 5 | `resources/validators/documents/no/NoOrgnr.validator` |
| `NzIrd` | dígito verificador | 5 | `resources/validators/documents/nz/NzIrd.validator` |
| `PaCedula` | formato | 4 | `resources/validators/documents/pa/PaCedula.validator` |
| `PeDni` | dígito verificador | 3 | `resources/validators/documents/pe/PeDni.validator` |
| `PeRuc` | dígito verificador | 5 | `resources/validators/documents/pe/PeRuc.validator` |
| `PhPhilsys` | formato | 4 | `resources/validators/documents/ph/PhPhilsys.validator` |
| `PkCnic` | estrutural | 5 | `resources/validators/documents/pk/PkCnic.validator` |
| `PlNip` | dígito verificador | 5 | `resources/validators/documents/pl/PlNip.validator` |
| `PlPesel` | dígito verificador | 5 | `resources/validators/documents/pl/PlPesel.validator` |
| `PlRegon` | dígito verificador | 5 | `resources/validators/documents/pl/PlRegon.validator` |
| `PtCc` | dígito verificador | 5 | `resources/validators/documents/pt/PtCc.validator` |
| `PtNif` | dígito verificador | 5 | `resources/validators/documents/pt/PtNif.validator` |
| `PtNiss` | dígito verificador | 3 | `resources/validators/documents/pt/PtNiss.validator` |
| `PyCi` | formato | 3 | `resources/validators/documents/py/PyCi.validator` |
| `PyRuc` | dígito verificador | 5 | `resources/validators/documents/py/PyRuc.validator` |
| `QaQid` | formato | 3 | `resources/validators/documents/qa/QaQid.validator` |
| `RoCnp` | dígito verificador | 5 | `resources/validators/documents/ro/RoCnp.validator` |
| `RoCui` | dígito verificador | 5 | `resources/validators/documents/ro/RoCui.validator` |
| `RsJmbg` | dígito verificador | 5 | `resources/validators/documents/rs/RsJmbg.validator` |
| `RsPib` | dígito verificador | 5 | `resources/validators/documents/rs/RsPib.validator` |
| `RuInn` | dígito verificador | 5 | `resources/validators/documents/ru/RuInn.validator` |
| `RuOgrn` | dígito verificador | 5 | `resources/validators/documents/ru/RuOgrn.validator` |
| `RwNationalId` | formato | 3 | `resources/validators/documents/rw/RwNationalId.validator` |
| `SaNationalId` | dígito verificador | 5 | `resources/validators/documents/sa/SaNationalId.validator` |
| `SeOrgnr` | dígito verificador | 5 | `resources/validators/documents/se/SeOrgnr.validator` |
| `SePersonnummer` | dígito verificador | 5 | `resources/validators/documents/se/SePersonnummer.validator` |
| `SeVat` | dígito verificador | 5 | `resources/validators/documents/se/SeVat.validator` |
| `SgNric` | dígito verificador | 5 | `resources/validators/documents/sg/SgNric.validator` |
| `SiDdv` | dígito verificador | 5 | `resources/validators/documents/si/SiDdv.validator` |
| `SiEmso` | dígito verificador | 5 | `resources/validators/documents/si/SiEmso.validator` |
| `SkDph` | dígito verificador | 5 | `resources/validators/documents/sk/SkDph.validator` |
| `SkRc` | estrutural | 5 | `resources/validators/documents/sk/SkRc.validator` |
| `SmCoe` | estrutural | 5 | `resources/validators/documents/sm/SmCoe.validator` |
| `SnNinea` | dígito verificador | 5 | `resources/validators/documents/sn/SnNinea.validator` |
| `SvDui` | dígito verificador | 5 | `resources/validators/documents/sv/SvDui.validator` |
| `SvNit` | dígito verificador | 5 | `resources/validators/documents/sv/SvNit.validator` |
| `ThMoa` | dígito verificador | 5 | `resources/validators/documents/th/ThMoa.validator` |
| `ThPin` | dígito verificador | 5 | `resources/validators/documents/th/ThPin.validator` |
| `TnCin` | estrutural | 4 | `resources/validators/documents/tn/TnCin.validator` |
| `TnMf` | formato | 5 | `resources/validators/documents/tn/TnMf.validator` |
| `TrTcKimlik` | dígito verificador | 5 | `resources/validators/documents/tr/TrTcKimlik.validator` |
| `TwNationalId` | dígito verificador | 5 | `resources/validators/documents/tw/TwNationalId.validator` |
| `TwUbn` | dígito verificador | 5 | `resources/validators/documents/tw/TwUbn.validator` |
| `TzNida` | estrutural | 4 | `resources/validators/documents/tz/TzNida.validator` |
| `UaEdrpou` | dígito verificador | 5 | `resources/validators/documents/ua/UaEdrpou.validator` |
| `UaRntrc` | dígito verificador | 5 | `resources/validators/documents/ua/UaRntrc.validator` |
| `UsDriverLicense` | formato | 6 | `resources/validators/documents/us/UsDriverLicense.validator` |
| `UsEin` | estrutural | 5 | `resources/validators/documents/us/UsEin.validator` |
| `UsItin` | estrutural | 5 | `resources/validators/documents/us/UsItin.validator` |
| `UsSsn` | estrutural | 5 | `resources/validators/documents/us/UsSsn.validator` |
| `UyCi` | dígito verificador | 5 | `resources/validators/documents/uy/UyCi.validator` |
| `UyRut` | dígito verificador | 5 | `resources/validators/documents/uy/UyRut.validator` |
| `UzPinfl` | formato | 3 | `resources/validators/documents/uz/UzPinfl.validator` |
| `VeCedula` | formato | 4 | `resources/validators/documents/ve/VeCedula.validator` |
| `VeRif` | dígito verificador | 5 | `resources/validators/documents/ve/VeRif.validator` |
| `VnCitizenId` | estrutural | 4 | `resources/validators/documents/vn/VnCitizenId.validator` |
| `VnMst` | dígito verificador | 5 | `resources/validators/documents/vn/VnMst.validator` |
| `ZaId` | dígito verificador | 5 | `resources/validators/documents/za/ZaId.validator` |
| `ZmNrc` | formato | 4 | `resources/validators/documents/zm/ZmNrc.validator` |
| `ZwNationalId` | formato | 4 | `resources/validators/documents/zw/ZwNationalId.validator` |

### Limites conhecidos

- **Origem dos algoritmos:** as regras vêm das especificações públicas dos órgãos emissores. Os documentos que o `python-stdnum` cobre foram conferidos contra ele (usado só como oráculo, nunca incluído no pacote): 102 validadores (inclusive o MC e o NL de identidade, e BA, ME, RS e MK, que usam a regra do EMŠO), com amostras válidas e inválidas, sem divergência além das listadas abaixo.
- **Sem oráculo:** `KzIin`, `LuNationalId`, `SvDui`, `UyCi`, `TwNationalId`, `SgNric`, `HkId`, `IrNationalId`, `AeEmiratesId`, `SaNationalId` e `IsKennitala` seguem o algoritmo publicado e foram conferidos apenas contra uma segunda implementação minha, escrita à parte; `SgNric` não cobre a série M (2022). `EgNationalId`, `LkNic`, `VnCitizenId`, `NgNin`, `MaCin`, `TnCin`, `HnDni`, `NiCedula`, `VeCedula`, `AlNid`, `AoBi`, `AzFin`, `BdNid`, `BhCpr`, `BwOmang`, `ByPersonalNumber`, `GePersonalNumber`, `GhCard`, `IdNik`, `IqNationalId`, `JmTrn`, `JoNationalNumber`, `KeNationalId`, `KgPin`, `KwCivilId`, `LyNationalId`, `MtId`, `NaId`, `PaCedula`, `PhPhilsys`, `PyCi`, `QaQid`, `RwNationalId`, `TzNida`, `UzPinfl`, `ZmNrc` e `ZwNationalId` conferem só a estrutura (e a data, quando o número a traz), porque o dígito de controle, quando existe, não é público.
- **Mais frouxos que o oráculo:** `AtTin` não consulta a tabela de repartições (confere só o dígito); `DoCedula` e `DoRnc` não aceitam a lista de números antigos que a emissora aceita sem a regra (são mais estritos); `MyNric` usa a lista de códigos de local de nascimento da própria estrutura do MyKad.
- **Divergências deliberadas do oráculo:** `DeSteuerId` rejeita três dígitos iguais seguidos (regra do Bundeszentralamt für Steuern que o oráculo não aplica); `FrNir` exige o primeiro dígito 1, 2, 3, 4, 7 ou 8; `MxRfc`: 22 de 25 amostras do oráculo têm dígito de controle aleatório que o algoritmo oficial recusa (o exemplo real `GODE561231GR8` concorda).
- **Não implementados, apesar de o oráculo existir:** `id.npwp` e a checagem de município do `id.nik` (a tabela é grande e não será copiada sem fonte própria; `IdNik` confere só estrutura e data), `us.ptin`/`us.atin`, os módulos bancários e de CEP do oráculo (já cobertos de outro modo) e os que só consultam serviços online.
- **Sem dígito verificador público:** `ArDni`, `CoCedula`, `BrRg`, `GbNino`, `CrCpf`, `CrCpj`, `CuNi`, `DzNif`, `KePin`, `MyNric`, `PkCnic`, `SmCoe`, `TnMf`, `AdNrt` e `UsEin` verificam só formato e faixas. `DkCpr` verifica só a data, porque desde 2007 não há dígito verificador garantido. `KrRrn`: números novos (desde outubro de 2020) não têm dígito verificador, então um número antigo que falha pode ser genuíno.
- **Carteiras de motorista dos EUA e do Canadá:** `UsDriverLicense` e `CaDriverLicense` exigem o estado ou a província e checam apenas o formato permitido; os formatos mudaram ao longo do tempo e dependem do emissor. Os formatos vêm de conhecimento público consolidado, sem oráculo independente: tratar como estrutural.
- **Sem exemplos independentes:** `BrPis`, `BrCnh`, `PtNiss`, `ArCuil` e `GbNino` têm exemplos calculados a partir do algoritmo publicado, sem uma biblioteca de referência para cruzar.
- **Não cobertos nesta versão:** os países sem validador de documento (o inventário está em `docs/paises.md`; são mais de 150 países e territórios, a maioria sem algoritmo público verificável), CTPS em papel, RG de cada estado brasileiro com algoritmo próprio, CNH de outros países, passaportes e CURP de pessoas nascidas fora da regra numérica.

## Outros validadores

| Recurso | Verifica | Exemplos | Arquivo |
|---|---|---|---|
| `Luhn` | formato | 3 | `resources/validators/algorithms/Luhn.validator` |
| `Mod97` | formato | 3 | `resources/validators/algorithms/Mod97.validator` |
| `Verhoeff` | formato | 2 | `resources/validators/algorithms/Verhoeff.validator` |
| `Email` | formato | 9 | `resources/validators/contact/Email.validator` |
| `Url` | formato | 5 | `resources/validators/contact/Url.validator` |
| `BirthDate` | formato | 5 | `resources/validators/dates/BirthDate.validator` |
| `DateRange` | formato | 5 | `resources/validators/dates/DateRange.validator` |
| `DateValue` | formato | 4 | `resources/validators/dates/DateValue.validator` |
| `TimeValue` | formato | 4 | `resources/validators/dates/TimeValue.validator` |
| `FileName` | formato | 5 | `resources/validators/files/FileName.validator` |
| `FileSize` | formato | 4 | `resources/validators/files/FileSize.validator` |
| `Bic` | formato | 4 | `resources/validators/finance/Bic.validator` |
| `CardNumber` | dígito verificador | 10 | `resources/validators/finance/CardNumber.validator` |
| `Iban` | dígito verificador | 8 | `resources/validators/finance/Iban.validator` |
| `Decimal` | formato | 5 | `resources/validators/numbers/Decimal.validator` |
| `Integer` | formato | 5 | `resources/validators/numbers/Integer.validator` |
| `Percentage` | formato | 4 | `resources/validators/numbers/Percentage.validator` |
| `Age` | formato | 4 | `resources/validators/personal/Age.validator` |
| `PersonName` | formato | 7 | `resources/validators/personal/PersonName.validator` |
| `Username` | formato | 6 | `resources/validators/personal/Username.validator` |
| `Phone` | formato | 41 | `resources/validators/phone/Phone.validator` |
| `PostalCode` | formato | 191 | `resources/validators/postal/PostalCode.validator` |
| `Password` | formato | 5 | `resources/validators/security/Password.validator` |
| `Pin` | formato | 4 | `resources/validators/security/Pin.validator` |

- `Iban`: 89 países do registro IBAN da SWIFT; 510 IBANs válidos e 534 inválidos gerados para todos eles foram conferidos contra o oráculo, sem divergência.
- `PostalCode`: os 249 países e territórios ISO 3166-1 mais Kosovo (XK). 183 têm formato publicado; 67 não usam código postal e só aceitam o valor vazio. Confere só o formato, nunca se o código existe. A tabela veio dos formatos públicos dos correios e **não tem oráculo independente**; o inventário por país está em `docs/paises.md`. Um código fora da lista ISO é *não suportado*.
- `Phone`: confere o código do país e a faixa de comprimento do número nacional. Cobre 248 territórios com DDI próprio e todos os códigos compartilhados (+1, +7, +44, +262, +358, +590, +599, +61, +672) por prefixo de área. Bouvet (BV) e Terras Austrais Francesas (TF) não têm plano de numeração e ficam *não suportados*. As faixas de comprimento foram escritas de memória, a partir de planos públicos, **sem oráculo independente**: são folgadas de propósito, para não recusar número real. **Não distingue fixo de celular** e não sabe se a linha existe: isso exige uma base de planos de numeração, que este pacote não traz.
- `CardNumber`: confere comprimento e Luhn e, opcionalmente, a bandeira (visa, mastercard, amex, discover, diners, jcb, unionpay).

## Máscaras

| Recurso | Exemplos | Arquivo |
|---|---|---|
| `Card` | 3 | `resources/masks/Card.mask` |
| `CardAmex` | 1 | `resources/masks/CardAmex.mask` |
| `DateDmy` | 2 | `resources/masks/DateDmy.mask` |
| `DateIso` | 1 | `resources/masks/DateIso.mask` |
| `Digits` | 1 | `resources/masks/Digits.mask` |
| `Document` | 15 | `resources/masks/Document.mask` |
| `Iban` | 2 | `resources/masks/Iban.mask` |
| `Phone` | 8 | `resources/masks/Phone.mask` |
| `PostalCode` | 8 | `resources/masks/PostalCode.mask` |
| `Time` | 2 | `resources/masks/Time.mask` |

## Pipes

| Recurso | Exemplos | Arquivo |
|---|---|---|
| `Bytes` | 4 | `resources/pipes/Bytes.pipe` |
| `Capitalize` | 2 | `resources/pipes/Capitalize.pipe` |
| `FormatCurrency` | 3 | `resources/pipes/FormatCurrency.pipe` |
| `FormatDate` | 4 | `resources/pipes/FormatDate.pipe` |
| `FormatDocument` | 3 | `resources/pipes/FormatDocument.pipe` |
| `FormatNumber` | 4 | `resources/pipes/FormatNumber.pipe` |
| `FormatPercent` | 3 | `resources/pipes/FormatPercent.pipe` |
| `FormatPhone` | 2 | `resources/pipes/FormatPhone.pipe` |
| `FormatPostalCode` | 2 | `resources/pipes/FormatPostalCode.pipe` |
| `FormatTime` | 2 | `resources/pipes/FormatTime.pipe` |
| `MaskCard` | 2 | `resources/pipes/MaskCard.pipe` |
| `Slug` | 2 | `resources/pipes/Slug.pipe` |
| `TitleCase` | 1 | `resources/pipes/TitleCase.pipe` |
| `Truncate` | 3 | `resources/pipes/Truncate.pipe` |

## Directives

| Recurso | Exemplos | Arquivo |
|---|---|---|
| `ClickOutside` | 0 | `resources/directives/ClickOutside.directive` |
| `Copy` | 0 | `resources/directives/Copy.directive` |
| `Focus` | 0 | `resources/directives/Focus.directive` |
| `InputFilter` | 0 | `resources/directives/InputFilter.directive` |
| `InputMask` | 0 | `resources/directives/InputMask.directive` |
| `Keyboard` | 0 | `resources/directives/Keyboard.directive` |
| `Visible` | 0 | `resources/directives/Visible.directive` |

As directives são lidas e conferidas pelo build do Core. Elas não têm `expect:` (dependem de um navegador) e ainda não têm teste automatizado neste repositório.
