# Changelog

Todas as mudanças notáveis deste projeto são documentadas aqui.

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/)
e este projeto segue [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [2.13.5](https://github.com/pabloedusilva/IndiosManager/compare/v2.13.4...v2.13.5) (2026-12-12)

### Correções de Bugs

* **fiscal:** corrige validação de UUID e downloads de documentos fiscais ([93bc13c](https://github.com/pabloedusilva/IndiosManager/commit/93bc13c3e7a4f817e28e82a6a1c385ef80119396))

### Manutenção

* sincronizar versões dos package.json para v2.13.3 [skip ci] ([315f02b](https://github.com/pabloedusilva/IndiosManager/commit/315f02bc64add32f6e2fb2684daeb409525e5478))

## [2.13.4](https://github.com/pabloedusilva/IndiosManager/compare/v2.13.3...v2.13.4) (2026-12-12)

### Correções de Bugs

* **notas-fiscais:** corrige validação de ID causando erro 400 com UUIDs válidos ([ca598a8](https://github.com/pabloedusilva/IndiosManager/commit/ca598a8cb8c4255c2d8453ea36b83265324fbce0))

### Manutenção

* sincronizar versões dos package.json para v2.13.2 [skip ci] ([3352799](https://github.com/pabloedusilva/IndiosManager/commit/3352799a50d0f3d77e635fd90b834212b4c2e045))

## [2.13.3](https://github.com/pabloedusilva/IndiosManager/compare/v2.13.2...v2.13.3) (2026-12-12)

### Correções de Bugs

* **notas-fiscais:** otimiza redirecionamento para DANFE do Focus NFe ([ae8fcad](https://github.com/pabloedusilva/IndiosManager/commit/ae8fcadfefb7a0313dfa7bdf35aa1e2debacdca7))

### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([f93861f](https://github.com/pabloedusilva/IndiosManager/commit/f93861fa7fad83546a929ddfde9131269a3d9d3a))

## [2.13.2](https://github.com/pabloedusilva/IndiosManager/compare/v2.13.1...v2.13.2) (2026-12-12)

### Correções de Bugs

* **auth:** corrige autenticação no Safari/iOS mantendo segurança ([4b49acd](https://github.com/pabloedusilva/IndiosManager/commit/4b49acd6e843c42cf7ef084d5d16cc640967a491))
* **fiscal:** corrige erros 400 nas rotas de notas fiscais ([3effd24](https://github.com/pabloedusilva/IndiosManager/commit/3effd24743270b8d2eac6bcce277a4bff67fc4ae))

### Refatorações

* reestrutura a gestão de pedidos, otimiza funcionalidades e melhora a organização do código ([6774436](https://github.com/pabloedusilva/IndiosManager/commit/677443657a6fd28cab277091dc56821e9c35c9fe))

### Manutenção

* sincronizar versões dos package.json para v2.13.1 [skip ci] ([7190ea3](https://github.com/pabloedusilva/IndiosManager/commit/7190ea30f98c354e088598e2e4d7a325b298e64e))

## [2.13.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.13.0...v2.13.1) (2026-12-12)


### Correções de Bugs

* **frontend:** adiciona cabeçalhos de segurança e protege o cache da PWA ([c1c045b](https://github.com/pabloedusilva/IndiosManager/commit/c1c045b3455bcaa015a07d80b62fbd38eafe4999))
* **tests:** adiciona jsdom como devDependency na raiz para resolver erro do workspace ([ea9f14f](https://github.com/pabloedusilva/IndiosManager/commit/ea9f14fe72d72c92660b26f03f77c75d2ddafa23))
* **backend:** protege rotas internas e endurece a segurança da API ([27a7925](https://github.com/pabloedusilva/IndiosManager/commit/27a792579fde6699d5e482096bb84a8a85fab5bb))


### Documentação

* adiciona política de segurança e checklist operacional ([268a657](https://github.com/pabloedusilva/IndiosManager/commit/268a657322875ca02bb049da0709ea2937d05b40))
* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([977f481](https://github.com/pabloedusilva/IndiosManager/commit/977f481a179305d50c0bd6fa014cd7a3406125f6))


### CI/CD

* adiciona atualizações automáticas de dependências ([e8ef167](https://github.com/pabloedusilva/IndiosManager/commit/e8ef16745a08b218b7f7dcf0e51227d09605cec9))
* corrige validação de commits no workflow de release ([03c121e](https://github.com/pabloedusilva/IndiosManager/commit/03c121e0735d3772f626541a646db47077e11639))


### Manutenção

* **config:** protege arquivos de ambiente e sincroniza dependências ([b0d6938](https://github.com/pabloedusilva/IndiosManager/commit/b0d6938c57f52bbb936c53674d7d9f5db02f3e04))
* sincronizar versões dos package.json para v2.12.3 [skip ci] ([d643cf1](https://github.com/pabloedusilva/IndiosManager/commit/d643cf17ab9b30bee6f55f133a6bb65e41c0d6b0))
* sincronizar versões dos package.json para v2.13.0 [skip ci] ([fac28f0](https://github.com/pabloedusilva/IndiosManager/commit/fac28f058882c98574fd5b6c7e54e84b5f178913))

## v2.13.0 (11/12/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.13.0)

[2.13.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.3...v2.13.0) (2026-12-11)

## [2.13.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.3...v2.13.0) (2026-12-11)


### Novas Funcionalidades

* atualizar domínio e corrigir autenticação mobile ([86a843f](https://github.com/pabloedusilva/IndiosManager/commit/86a843fb53ecffb46344566efda21c8402b4603c))

## v2.12.3 (11/12/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.12.3)

[2.12.3](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.2...v2.12.3) (2026-12-11)

## [2.12.3](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.2...v2.12.3) (2026-12-11)


### Correções de Bugs

* **auth:** aprimora diagnóstico e corrige autenticação mobile ([71c4638](https://github.com/pabloedusilva/IndiosManager/commit/71c4638d11c475d8eeae12bfdf49d13cb28fd8bb))


### Manutenção

* sincronizar versões dos package.json para v2.12.1 [skip ci] ([f269d31](https://github.com/pabloedusilva/IndiosManager/commit/f269d31a79311dc8a48c95e28675c0d4dc05f11b))
* sincronizar versões dos package.json para v2.12.2 [skip ci] ([4c51fd9](https://github.com/pabloedusilva/IndiosManager/commit/4c51fd99e06e9f9a7dff1a5ff3211964ac9a5fce))

## v2.12.2 (11/12/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.12.2)

[2.12.2](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.1...v2.12.2) (2026-12-11)

## [2.12.2](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.1...v2.12.2) (2026-12-11)


### Correções de Bugs

* **auth:** corrige autenticação mobile e configurações de CORS ([b60aed4](https://github.com/pabloedusilva/IndiosManager/commit/b60aed403dc3001dbe9b4fba297eca76861d63a6))


### Manutenção

* sincronizar versões dos package.json para v2.12.0 [skip ci] ([7ee6020](https://github.com/pabloedusilva/IndiosManager/commit/7ee60205b37b32220b31d9911d0de1f7ae74839f))

## v2.12.1 (11/12/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.12.1)

[2.12.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.0...v2.12.1) (2026-12-11)

## [2.12.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.12.0...v2.12.1) (2026-12-11)


### Correções de Bugs

* **relatorios:** corrige rotas e validações do sistema de relatórios ([03dd50f](https://github.com/pabloedusilva/IndiosManager/commit/03dd50f6bc7ac3bd0349de3bb2e9d2955422c35d))

## v2.12.0 (18/10/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.12.0)

[2.12.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.11.1...v2.12.0) (2026-10-18)

## [2.12.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.11.1...v2.12.0) (2026-10-18)


### Novas Funcionalidades

* aprimora funcionalidade de geração do relatório mensal ([e793273](https://github.com/pabloedusilva/IndiosManager/commit/e793273f24f056dd0f4769f18e50f465c05bb4e6))


### Correções de Bugs

* corrige instalação de dependências nos workflows CI/CD ([0c7364e](https://github.com/pabloedusilva/IndiosManager/commit/0c7364e5eb8db39eb2bcf6e6a6d5880d973bd5c0))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([e3c22cc](https://github.com/pabloedusilva/IndiosManager/commit/e3c22cc5f590102f1849b14c8f3acb8719ec61bf))


### Manutenção

* sincronizar versões dos package.json para v2.11.1 [skip ci] ([d7890cd](https://github.com/pabloedusilva/IndiosManager/commit/d7890cd458c140d91cf5347149b214b1ff7e2ccf))

## v2.11.1 (20/09/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.11.1)

[2.11.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.11.0...v2.11.1) (2026-09-20)

## [2.11.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.11.0...v2.11.1) (2026-09-20)


### Correções de Bugs

* corrigir rodapé do login e loader ([59d73c7](https://github.com/pabloedusilva/IndiosManager/commit/59d73c7d0ed504d67bd103ef8c456f362bb45ef6))


### Manutenção

* sincronizar versões dos package.json para v2.11.0 [skip ci] ([1cf2974](https://github.com/pabloedusilva/IndiosManager/commit/1cf2974c83932b912ccdf97f47ae2f9443724956))


### Estilo

* atualizar estilo do botão de download de XMLs ([edb27d9](https://github.com/pabloedusilva/IndiosManager/commit/edb27d99946b0b8cf9bc438e7ccd390848e8e6aa))

## v2.11.0 (20/09/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.11.0)

[2.11.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.10.0...v2.11.0) (2026-09-20)

## [2.11.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.10.0...v2.11.0) (2026-09-20)


### Novas Funcionalidades

* adicionar geração automática de relatórios mensais ([e8d5a9f](https://github.com/pabloedusilva/IndiosManager/commit/e8d5a9fd32d7b00d454a6c4c1c16ec1e49b79caf))


### Correções de Bugs

* corrigir paginação e filtro de período das notas fiscais ([a793a68](https://github.com/pabloedusilva/IndiosManager/commit/a793a6841ae8bfe5dcf1699d7911ba9e5fbcc836))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([87fc2e9](https://github.com/pabloedusilva/IndiosManager/commit/87fc2e98e62f446386a098306d422d653e095075))


### Manutenção

* forçar nova build do CI ([3fea591](https://github.com/pabloedusilva/IndiosManager/commit/3fea59192b065357203505e32ee5965587ed2afd))
* mesclar branch 'develop' na main ([5ee5111](https://github.com/pabloedusilva/IndiosManager/commit/5ee511154d318c25b9ca1346f9942a13b906e080))

## v2.10.0 (04/09/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.10.0)

[2.10.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.9.0...v2.10.0) (2026-09-04)

## [2.10.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.9.0...v2.10.0) (2026-09-04)


### Novas Funcionalidades

* **notas-fiscais:** implementa backup de DANFEs e XMLs via Focus NFe ([e810d98](https://github.com/pabloedusilva/IndiosManager/commit/e810d98a31b491f8591f90ddd3fedc5083b70431))


### Manutenção

* **config:** atualiza nome da aplicação e corrige CORS ([244fec9](https://github.com/pabloedusilva/IndiosManager/commit/244fec999784b132c68352f8bca3e4049086772d))
* resolve conflitos do merge ([03438f2](https://github.com/pabloedusilva/IndiosManager/commit/03438f2e0a0364bd27de23df40eb1371332bf492))
* restaura versão estável e atualiza nomes das guias ([de01215](https://github.com/pabloedusilva/IndiosManager/commit/de01215d9ebb174940659bfa9cbaca1332efc448))
* sincronizar versões dos package.json para v2.9.0 [skip ci] ([1a4291c](https://github.com/pabloedusilva/IndiosManager/commit/1a4291c1f4a126edb46d487976e7b50ce4f841e5))

## v2.9.0 (30/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.9.0)

[2.9.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.8.0...v2.9.0) (2026-08-30)

## [2.9.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.8.0...v2.9.0) (2026-08-30)


### Novas Funcionalidades

* **contabilidade:** exibe nome do cliente nas notas fiscais ([ee85a3c](https://github.com/pabloedusilva/IndiosManager/commit/ee85a3cca18327947c0be9c2ae8ebb70d391f479))


### Refatorações

* **branding:** renomeia aplicativo para Indios Manager ([b8102ed](https://github.com/pabloedusilva/IndiosManager/commit/b8102ede10fe2311bec333df7a035340dbff5c4f))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([cfdb20b](https://github.com/pabloedusilva/IndiosManager/commit/cfdb20bcb2ebd90fb6e88f4828ed9c9bbe4d5c5d))


### Manutenção

* atualiza package-locks para versão 2.8.0 e novo nome indios-manager ([ac2e139](https://github.com/pabloedusilva/IndiosManager/commit/ac2e139c2aec6f5296696899beda51e92d307c4d))
* restaura configurações do GitHub ([4592da2](https://github.com/pabloedusilva/IndiosManager/commit/4592da2ea9f6533a4aa49ba0db52d2cc3754e97b))
* rollback para versão estável ([b232fbf](https://github.com/pabloedusilva/IndiosManager/commit/b232fbf949272a1667432bc1a42db20941e3dc48))
* sincroniza package-locks após renomeação do projeto ([1e0457f](https://github.com/pabloedusilva/IndiosManager/commit/1e0457f226b5b64c0d7af175298eb31f47c9a75c))
* sincronizar versões dos package.json para v2.6.0 [skip ci] ([1449f75](https://github.com/pabloedusilva/IndiosManager/commit/1449f75db3570e24d15636a105f6f84901dea78b))
* sincronizar versões dos package.json para v2.7.0 [skip ci] ([45126c7](https://github.com/pabloedusilva/IndiosManager/commit/45126c7b689fc45c8f9b3d5b78a0dfed93941a55))
* sincronizar versões dos package.json para v2.8.0 [skip ci] ([5d81b87](https://github.com/pabloedusilva/IndiosManager/commit/5d81b87fb825b2937b543e01d68fb888c7ce1d7c))

## v2.8.0 (29/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.8.0)

[2.8.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.7.0...v2.8.0) (2026-08-29)

## [2.8.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.7.0...v2.8.0) (2026-08-29)


### Novas Funcionalidades

* **ui:** aprimora loader, reprodução de vídeo e identificação de versão ([061bcf0](https://github.com/pabloedusilva/IndiosManager/commit/061bcf04fc95af41020b2a21abb9a8f15d95bc7e))

## v2.7.0 (29/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.7.0)

[2.7.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.6.0...v2.7.0) (2026-08-29)

## [2.7.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.6.0...v2.7.0) (2026-08-29)


### Novas Funcionalidades

* **ui:** adiciona novo vídeo ao loader e aprimora animações ([d71ba6b](https://github.com/pabloedusilva/IndiosManager/commit/d71ba6bbb84764759c7e8198c0155e131e98257f))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([229a966](https://github.com/pabloedusilva/IndiosManager/commit/229a96679933e66f7aabce70d5a991528e931ded))

## v2.6.0 (28/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.6.0)

[2.6.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.5.0...v2.6.0) (2026-08-28)

## [2.6.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.5.0...v2.6.0) (2026-08-28)


### Novas Funcionalidades

* **ui:** adapta loader ao tema do usuário ([c949b8a](https://github.com/pabloedusilva/IndiosManager/commit/c949b8a0f068f43df8478c42d237d912d323b1e3))


### Refatorações

* **release:** melhora limpeza e formatação das notas de atualização ([dfa75e6](https://github.com/pabloedusilva/IndiosManager/commit/dfa75e689647d5e77ed6f26ce140c0b502dae0c6))


### Manutenção

* sincronizar versões dos package.json para v2.5.0 [skip ci] ([085d7a8](https://github.com/pabloedusilva/IndiosManager/commit/085d7a8ef3eab5dfb2e47c904002d3990686b7f2))

## v2.5.0 (28/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.5.0)

[2.5.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.4.0...v2.5.0) (2026-08-28)

## [2.5.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.4.0...v2.5.0) (2026-08-28)


### Novas Funcionalidades

* **fiscal:** implementa download de backup de NFC-e via Focus NFe ([885c6c5](https://github.com/pabloedusilva/IndiosManager/commit/885c6c55f9476666fc4c4824433e95893bb989b1))
* **contabilidade:** implementa sistema completo de atualização em tempo real ([4feece2](https://github.com/pabloedusilva/IndiosManager/commit/4feece2924c4157ad72e1400249a753507213445))
* **produtos:** implementa validação e formatação automática do NCM ([cca6c1c](https://github.com/pabloedusilva/IndiosManager/commit/cca6c1caddbea0611deb2ae6c51b644006a187fa))


### Correções de Bugs

* **nfce:** ajusta valores de pagamento e troco conforme forma de pagamento ([3f528a5](https://github.com/pabloedusilva/IndiosManager/commit/3f528a579b4e3275a7ed26426b70784ed43c0cc5))
* corrigir URL do repositório GitHub para IndiosManager ([8714687](https://github.com/pabloedusilva/IndiosManager/commit/871468720b03bd1ac59c8e6806b789b57486d45a))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([aac2b90](https://github.com/pabloedusilva/IndiosManager/commit/aac2b90320f952ad47e33df39205cd2f603cac31))
* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([657e424](https://github.com/pabloedusilva/IndiosManager/commit/657e42430a78df6fb1a074df9e7d0514e8f13bff))
* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([e530641](https://github.com/pabloedusilva/IndiosManager/commit/e530641c327e19baccd38d529702581c1f07b4f4))


### Manutenção

* **branding:** atualiza logos e favicons ([d9c00ff](https://github.com/pabloedusilva/IndiosManager/commit/d9c00ff3f07c1064ec0daef8e448cfc4ed124e91))
* sincronizar versões dos package.json para v2.3.1 [skip ci] ([0c79d44](https://github.com/pabloedusilva/IndiosManager/commit/0c79d4495a7a591fac7b36be0fe357f67232cabb))
* sincronizar versões dos package.json para v2.4.0 [skip ci] ([5c5ec9d](https://github.com/pabloedusilva/IndiosManager/commit/5c5ec9da470d2304293587b862f76b303de563c1))

## v2.4.0 (17/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.4.0)

[2.4.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.3.1...v2.4.0) (2026-08-17)

## [2.4.0](https://github.com/pabloedusilva/Indios/compare/v2.3.1...v2.4.0) (2026-08-17)


### Novas Funcionalidades

* **pedidos:** implementa edição de pedidos com adição de itens ([a4f34f9](https://github.com/pabloedusilva/Indios/commit/a4f34f97f863fbe55b308f9e2e1103569f27e3f2))

## v2.3.1 (16/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.3.1)

[2.3.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.3.0...v2.3.1) (2026-08-16)

## [2.3.1](https://github.com/pabloedusilva/Indios/compare/v2.3.0...v2.3.1) (2026-08-16)


### Correções de Bugs

* **release:** remove metadados técnicos das notas de atualização ([42ab3d9](https://github.com/pabloedusilva/Indios/commit/42ab3d9e9cbad3e3b104226c7e4b0cd71b651e48))


### Manutenção

* sincronizar versões dos package.json para v2.3.0 [skip ci] ([9179be9](https://github.com/pabloedusilva/Indios/commit/9179be933fbc9515ec41454b76435c977e6a74e7))

## v2.3.0 (16/08/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.3.0)

[2.3.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.2.0...v2.3.0) (2026-08-16)

## [2.3.0](https://github.com/pabloedusilva/Indios/compare/v2.2.0...v2.3.0) (2026-08-16)


### Novas Funcionalidades

* **notas-fiscais:** adicionar chave de acesso aos nomes dos XMLs ([5cba3f6](https://github.com/pabloedusilva/Indios/commit/5cba3f68357538fa5946eedc53d245621d8a4c86))
* **pagamento:** adicionar cobrança mensal via InfinitePay e otimizar pool de conexões ([f1ffd1c](https://github.com/pabloedusilva/Indios/commit/f1ffd1cfaad786114983e58016c2c2046124219f))
* **notas-fiscais:** adicionar emissão automática via API do Focus NFe ([8fc2e84](https://github.com/pabloedusilva/Indios/commit/8fc2e84bff3d9097ed6a01fec8c3d7c42e14e3d8))
* **download:** adicionar progresso global para downloads ([fb1125b](https://github.com/pabloedusilva/Indios/commit/fb1125bd5503def5f3640f6a8871faf5373db055))


### Correções de Bugs

* **release:** corrigir automação do processo de release ([2b8a2bd](https://github.com/pabloedusilva/Indios/commit/2b8a2bd6d7a79422d14a2d8c1ab219e19c2fb8dc))
* **fiscal:** corrigir emissão e cancelamento de notas e ajustes na interface ([7f6f084](https://github.com/pabloedusilva/Indios/commit/7f6f08451684cbee1e06dc42e5e82cc372e1bca8))
* **ci:** restaura script test:run para evitar falhas no pipeline de CI/CD ([8ebff41](https://github.com/pabloedusilva/Indios/commit/8ebff41b18fbecece6072fa55426440873c99e08))


### Refatorações

* **ui:** melhorar interface e ajustar conexão com banco de dados ([2b07d46](https://github.com/pabloedusilva/Indios/commit/2b07d46ba100d4f6de1c2926eb5c8b02ec47fc0a))
* **config:** remove dependência do .env.fiscal e centraliza configurações no .env ([dacce78](https://github.com/pabloedusilva/Indios/commit/dacce7878cd7b64fd2a84ee89501d0c1aa69beda))
* **pedidos:** remover botão de marcar todos como concluído, finalização em massa e exigir pagamento ([98f687c](https://github.com/pabloedusilva/Indios/commit/98f687c3b3de019be1d44b21a89cb6cc1e61d3ab))
* **pagamento:** remover integração de cobrança mensal do Mercado Pago ([cea459c](https://github.com/pabloedusilva/Indios/commit/cea459ce5871faf6175fefd490b4a844a6ae9b1d))


### Documentação

* **readme:** atualizar descrição com emissão de notas fiscais pela SEFAZ ([77bfd3b](https://github.com/pabloedusilva/Indios/commit/77bfd3b8ec6bdce504da758a21330a569820aa79))
* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([d08eade](https://github.com/pabloedusilva/Indios/commit/d08eade7e6f9532e5dff92c945adc7751c72c7bf))


### Manutenção

* sincronizar versões dos package.json para v2.1.1 [skip ci] ([9eb0de4](https://github.com/pabloedusilva/Indios/commit/9eb0de454b78bb272a93e4a4e0d5318d07ca19e4))
* sincronizar versões dos package.json para v2.2.0 [skip ci] ([0b82ba8](https://github.com/pabloedusilva/Indios/commit/0b82ba86b562dbb65fcca274c5462479cfb5a1ba))

## v2.2.0 (24/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.2.0)

[2.2.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.1.1...v2.2.0) (2026-05-24)

## [2.2.0](https://github.com/pabloedusilva/Indios/compare/v2.1.1...v2.2.0) (2026-05-24)


### Novas Funcionalidades

* implementar pedidos sem nome com geração automática de cliente temporário e remover cross-env dos scripts de produção ([c0b682a](https://github.com/pabloedusilva/Indios/commit/c0b682a66fde3d555ab9f81ebe7034cb7e02d9f4))


### Correções de Bugs

* remover dependência desnecessária do cross-env no Render ([65dc121](https://github.com/pabloedusilva/Indios/commit/65dc121a3cc43ec778cf7e85a007b9184953d312))

## v2.1.1 (24/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.1.1)

[2.1.1](https://github.com/pabloedusilva/IndiosManager/compare/v2.1.0...v2.1.1) (2026-05-24)

## [2.1.1](https://github.com/pabloedusilva/Indios/compare/v2.1.0...v2.1.1) (2026-05-24)


### Correções de Bugs

* corrigir execução do cross-env em produção ([375498d](https://github.com/pabloedusilva/Indios/commit/375498dcc82a25410cc1ca3cda2a0147223adbbe))
* corrigir execução do cross-env em produção ([c3c9ba1](https://github.com/pabloedusilva/Indios/commit/c3c9ba1c57a2611c6ef9d97ad8f82df4f2bef448))

## v2.1.0 (24/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.1.0)

[2.1.0](https://github.com/pabloedusilva/IndiosManager/compare/v2.0.0...v2.1.0) (2026-05-24)

## [2.1.0](https://github.com/pabloedusilva/Indios/compare/v2.0.0...v2.1.0) (2026-05-24)


### Novas Funcionalidades

* migração para PostgreSQL, correções e suporte a pedidos anônimos ([33f2e4a](https://github.com/pabloedusilva/Indios/commit/33f2e4adfdc1af238c700042337a9ffcd209bb29))

## v2.0.0 (19/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v2.0.0)

[2.0.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.12.0...v2.0.0) (2026-05-19)

## [2.0.0](https://github.com/pabloedusilva/Indios/compare/v1.12.0...v2.0.0) (2026-05-19)


### ⚠ BREAKING CHANGES

* lançamento oficial da versão 2.0.0


### Novas Funcionalidades

* lançamento oficial da versão 2.0.0 ([68b4aa9](https://github.com/pabloedusilva/Indios/commit/68b4aa91732d8fcd689eda690e1e77efce712122))

## v1.12.0 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.12.0)

[1.12.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.11.2...v1.12.0) (2026-05-17)

## [1.12.0](https://github.com/pabloedusilva/Indios/compare/v1.11.2...v1.12.0) (2026-05-17)


### Novas Funcionalidades

* **ui:** melhorias no badge de versão ([880161f](https://github.com/pabloedusilva/Indios/commit/880161fe956a41220d0f399a8bf60ae15e170103))

## v1.11.2 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.11.2)

[1.11.2](https://github.com/pabloedusilva/IndiosManager/compare/v1.11.1...v1.11.2) (2026-05-17)

## [1.11.2](https://github.com/pabloedusilva/Indios/compare/v1.11.1...v1.11.2) (2026-05-17)


### Correções de Bugs

* **ci:** adicionar token de autenticação em todos os checkouts ([6720cf0](https://github.com/pabloedusilva/Indios/commit/6720cf047fc3c05bc13ced59c9019b40d553583d))

## v1.11.1 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.11.1)

[1.11.1](https://github.com/pabloedusilva/IndiosManager/compare/v1.11.0...v1.11.1) (2026-05-17)

## [1.11.1](https://github.com/pabloedusilva/Indios/compare/v1.11.0...v1.11.1) (2026-05-17)


### Correções de Bugs

* **ci:** adicionar token de autenticação em todos os checkouts ([e5ea527](https://github.com/pabloedusilva/Indios/commit/e5ea5276c24b81577bfae9986a3a9c8e3a60b03c))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([3c310ff](https://github.com/pabloedusilva/Indios/commit/3c310ff1fc7ffab207087ab0ee33f448acb3bc31))

## v1.11.0 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.11.0)

[1.11.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.10.0...v1.11.0) (2026-05-17)

## [1.11.0](https://github.com/pabloedusilva/Indios/compare/v1.10.0...v1.11.0) (2026-05-17)


### Novas Funcionalidades

* corrigir autenticação do workflow ([b717b1a](https://github.com/pabloedusilva/Indios/commit/b717b1a3bc09988742b0753dd5d888079f1f77d1))
* testar release automática ([b482a28](https://github.com/pabloedusilva/Indios/commit/b482a283b007434b9796f9ee57a6ca8f21d1e7fe))

## v1.10.0 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.10.0)

[1.10.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.9.0...v1.10.0) (2026-05-17)

## [1.10.0](https://github.com/pabloedusilva/Indios/compare/v1.9.0...v1.10.0) (2026-05-17)


### Novas Funcionalidades

* validar sincronização automática ([4633603](https://github.com/pabloedusilva/Indios/commit/4633603378204440f566dfaf7d33fa1dca542433))

## v1.9.0 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.9.0)

[1.9.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.8.1...v1.9.0) (2026-05-17)

## [1.9.0](https://github.com/pabloedusilva/Indios/compare/v1.8.1...v1.9.0) (2026-05-17)


### Novas Funcionalidades

* remover links de commit do modal de update notes ([574db03](https://github.com/pabloedusilva/Indios/commit/574db033d0b11ba39edc91c0ddc5d9d838fc16a3))

## v1.8.1 (17/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.8.1)

[1.8.1](https://github.com/pabloedusilva/IndiosManager/compare/v1.8.0...v1.8.1) (2026-05-17)

## [1.8.1](https://github.com/pabloedusilva/Indios/compare/v1.8.0...v1.8.1) (2026-05-17)


### Correções de Bugs

* **release:** corrige sincronização para salvar releases e tags automaticamente no banco ao abrir pull request ([f2d3ba7](https://github.com/pabloedusilva/Indios/commit/f2d3ba703e6dc2c629a5a52176d15f3f55a2e68f))

## v1.8.0 (16/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.8.0)

[1.8.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.7.0...v1.8.0) (2026-05-16)

## [1.8.0](https://github.com/pabloedusilva/Indios/compare/v1.7.0...v1.8.0) (2026-05-16)


### Novas Funcionalidades

* implementar sistema completo de automação (CHANGELOG, package.json, update notes) ([8da7130](https://github.com/pabloedusilva/Indios/commit/8da71301e3ebf983a0f6bf776d5b69442f1e11fe))

## v1.7.0 (16/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.7.0)

[1.7.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.6.0...v1.7.0) (2026-05-16)

## [1.7.0](https://github.com/pabloedusilva/Indios/compare/v1.6.0...v1.7.0) (2026-05-16)


### Novas Funcionalidades

* **ci:** sincronizar package.json com última tag do GitHub em PRs ([14c8eaf](https://github.com/pabloedusilva/Indios/commit/14c8eafc2822506d0b09adc1e4b5f25911cb72f8))

## v1.6.0 (16/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.6.0)

[1.6.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.5.0...v1.6.0) (2026-05-16)

## [1.6.0](https://github.com/pabloedusilva/Indios/compare/v1.5.0...v1.6.0) (2026-05-16)


### Novas Funcionalidades

* adicionar script de sincronização automática do CHANGELOG com GitHub ([46fbd49](https://github.com/pabloedusilva/Indios/commit/46fbd498bc6fd720c7ed4d8245f80d4e0c6ff637))


### Documentação

* sincronizar CHANGELOG.md com releases do GitHub [skip ci] ([571d7e0](https://github.com/pabloedusilva/Indios/commit/571d7e0eea446f3367f39008ebac33db2ab43814))

## v1.5.0 (16/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.5.0)

[1.5.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.4.0...v1.5.0) (2026-05-16)

## [1.5.0](https://github.com/pabloedusilva/Indios/compare/v1.4.0...v1.5.0) (2026-05-16)


### Novas Funcionalidades

* **ci:** adiciona sistema automático de versionamento, sincronização de package.json e deploy com GitHub Actions e semantic-release ([7cb333d](https://github.com/pabloedusilva/Indios/commit/7cb333d94d00adaacae713418fe98c73f49f6bcf))


### Documentação

* **changelog:** atualiza CHANGELOG com novas releases e melhorias ([4d92497](https://github.com/pabloedusilva/Indios/commit/4d92497dca48addf2c4d1c9537a4e2c0cd41f8d9))

## v1.4.0 (16/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.4.0)

[1.4.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.3.0...v1.4.0) (2026-05-16)

## [1.4.0](https://github.com/pabloedusilva/Indios/compare/v1.3.0...v1.4.0) (2026-05-16)


### Novas Funcionalidades

* implementar sistema completo de release automático com modal de update notes ([80d5124](https://github.com/pabloedusilva/Indios/commit/80d512476bd0b5528eab390f56809f0a3b586848))

## v1.3.0 (16/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.3.0)

[1.3.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.2.5...v1.3.0) (2026-05-16)

## [1.3.0](https://github.com/pabloedusilva/Indios/compare/v1.2.5...v1.3.0) (2026-05-16)


### Novas Funcionalidades

* implementar sistema de update notes com modal automático ([b62e680](https://github.com/pabloedusilva/Indios/commit/b62e680ea0bab6c605e6a7a6414453559b9d788d))

## v1.2.5 (13/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.2.5)

[1.2.5](https://github.com/pabloedusilva/IndiosManager/compare/v1.2.4...v1.2.5) (2026-05-13)

## [1.2.5](https://github.com/pabloedusilva/Indios/compare/v1.2.4...v1.2.5) (2026-05-13)


### Correções de Bugs

* sincroniza package.json com versao da ultima tag ([7cf10f3](https://github.com/pabloedusilva/Indios/commit/7cf10f34b23d9707b753f8599fd0edbfb2667abb))

## v1.2.4 (13/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.2.4)

[1.2.4](https://github.com/pabloedusilva/IndiosManager/compare/v1.2.3...v1.2.4) (2026-05-13)

## [1.2.4](https://github.com/pabloedusilva/Indios/compare/v1.2.3...v1.2.4) (2026-05-13)


### Correções de Bugs

* **ci:** elimina conflitos do semantic-release utilizando atualização manual do package.json no workflow ([e757e64](https://github.com/pabloedusilva/Indios/commit/e757e647ab623279edab40a138e39f4c5b666015))

## v1.2.3 (13/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.2.3)

[1.2.3](https://github.com/pabloedusilva/IndiosManager/compare/v1.2.2...v1.2.3) (2026-05-13)

## [1.2.3](https://github.com/pabloedusilva/Indios/compare/v1.2.2...v1.2.3) (2026-05-13)


### Correções de Bugs

* **ci:** ajusta condição de secrets para compatibilidade com GitHub Actions ([10633ff](https://github.com/pabloedusilva/Indios/commit/10633ffcb2f6fa395af5cc5304db3fcb0adfe6b7))

## v1.2.2 (13/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.2.2)

[1.2.2](https://github.com/pabloedusilva/IndiosManager/compare/v1.2.1...v1.2.2) (2026-05-13)

## [1.2.2](https://github.com/pabloedusilva/Indios/compare/v1.2.1...v1.2.2) (2026-05-13)


### Correções de Bugs

* corrige versao no package.json ([dcb624f](https://github.com/pabloedusilva/Indios/commit/dcb624fd94b0f0d8f9f7e8f4910ddf96c8def485))

## v1.2.1 (13/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.2.1)

[1.2.1](https://github.com/pabloedusilva/IndiosManager/compare/v1.2.0...v1.2.1) (2026-05-13)

## [1.2.1](https://github.com/pabloedusilva/Indios/compare/v1.2.0...v1.2.1) (2026-05-13)


### Correções de Bugs

* **release:** estabiliza pipeline de release automático com commit de versão e changelog ([5093166](https://github.com/pabloedusilva/Indios/commit/5093166af3b7f0427fd83975639dfefac2de8861))

## v1.2.0 (13/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.2.0)

[1.2.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.1.0...v1.2.0) (2026-05-13)

## [1.2.0](https://github.com/pabloedusilva/Indios/compare/v1.1.0...v1.2.0) (2026-05-13)


### Novas Funcionalidades

* implementa fluxo automático de versionamento no frontend integrado ao semantic-release ([4ff88b4](https://github.com/pabloedusilva/Indios/commit/4ff88b49049eb0cdff410ee6b5150e1b5b05e622))

## v1.1.0 (12/05/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.1.0)

[1.1.0](https://github.com/pabloedusilva/IndiosManager/compare/v1.0.0...v1.1.0) (2026-05-12)

## [1.1.0](https://github.com/pabloedusilva/Indios/compare/v1.0.0...v1.1.0) (2026-05-12)


### Novas Funcionalidades

* adiciona efeito parallax 3D no vídeo com rotação, escala e sombra dinâmica ([c3f2d05](https://github.com/pabloedusilva/Indios/commit/c3f2d0506707f7cff5cef07c39a2598c7d065162))
* **pedidos:** adiciona finalização em massa com status sem_pagamento ([3075bba](https://github.com/pabloedusilva/Indios/commit/3075bba0edabbd4ea32b7794aba4cf6ad4f7388c))
* adiciona logo centralizada no topo do cupom com ajuste para impressão térmica ([ebf4936](https://github.com/pabloedusilva/Indios/commit/ebf493663066e9b3b4862eec518abb952d99842d))
* **frontend:** adicionar guard global de conexão com loader fullscreen ([6b09db9](https://github.com/pabloedusilva/Indios/commit/6b09db9cbda7aa4a9deaf8df62243f93bdeb36f1))
* **ui:** ajustar fluxo de modais no pagamento PIX ([925be8b](https://github.com/pabloedusilva/Indios/commit/925be8bcd9a968cf0580420319a13277eb87ec4f))
* **ui:** atualizar modal PIX removendo botão de fechar e ajustando expiração ([a909df0](https://github.com/pabloedusilva/Indios/commit/a909df0f853afc4e502b14278f4c0c56ca03088d))
* **pagamentos:** exibe banner de cobrança a partir do dia 23 com prazo de 5 dias para pagamento ([3a12c31](https://github.com/pabloedusilva/Indios/commit/3a12c31e49ae8e36df9d251d706a634b39e5bc85))
* implementa cardápio público com melhorias de UI e suporte a imagens e vídeos ([90fe61a](https://github.com/pabloedusilva/Indios/commit/90fe61a75718a98d2a991302e2b6173ef527e54b))
* **pagamentos:** implementa checkout transparente com todos os métodos e remove obrigatoriedade de login ([53c0ebe](https://github.com/pabloedusilva/Indios/commit/53c0ebe50494127b85f22f978fa65c7c787fc757))
* implementa fluxo completo de histórico de pagamentos com geração de comprovante PDF e interface no frontend ([e9647ef](https://github.com/pabloedusilva/Indios/commit/e9647efe66fa00481fcceef4cbae7572391ed5f9))
* **pix:** implementar controle de expiração, limpeza automática e ciclo de vida de 24h do QR Code ([87d3608](https://github.com/pabloedusilva/Indios/commit/87d3608bb1a9a5406d79e39f3f6f200512b9709a))
* **pagamentos:** implementar integração completa com PIX e webhook do Mercado Pago ([ed9d455](https://github.com/pabloedusilva/Indios/commit/ed9d4556eeed286a9ca56d8776d5890f6bf814ec))
* permite abrir cardápio em nova aba sem sair da dashboard ([5ce7875](https://github.com/pabloedusilva/Indios/commit/5ce78757c711056e9d06b576519823ba968be3c0))
* **pagamentos:** prepara fluxo de pagamento para produção com Mercado Pago ([5e8ab5c](https://github.com/pabloedusilva/Indios/commit/5e8ab5ca69548e94fac16ce3906e517c673c2ee6))
* refina animação do checkmark com comprimento preciso e easing mais natural ([b48d701](https://github.com/pabloedusilva/Indios/commit/b48d701219cc249765a92918f1d0817537cf9a21))
* relatórios com data real, portal em modais e soft delete de produtos ([bce24e8](https://github.com/pabloedusilva/Indios/commit/bce24e800db70b82fd1bc859269d73f208a21747))
* **pagamentos:** substituir Checkout Pro por fluxo exclusivo de PIX ([8625616](https://github.com/pabloedusilva/Indios/commit/86256162820e2d85a73d367d32d816665107701d))


### Correções de Bugs

* **ci:** adiciona --passWithNoTests ao vitest para nao falhar sem arquivos de teste ([9f3dda0](https://github.com/pabloedusilva/Indios/commit/9f3dda08fa858f9815d3349b638058eedfd2eb98))
* adiciona setupFiles ausentes do Vitest para estabilizar pipeline ([c2286e6](https://github.com/pabloedusilva/Indios/commit/c2286e689616dee814d362f045a93ecd2c7213f3))
* ajusta janela do banner para exibir do dia 25 ([ce44d12](https://github.com/pabloedusilva/Indios/commit/ce44d12ae6adc4595ec17dc2672c18fe8a86c44d))
* altera idempotencyKey para incluir timestamp ao forçar novo PIX, evitando reutilização de pagamentos expirado ([44278ff](https://github.com/pabloedusilva/Indios/commit/44278ffe9922ed7f2e35665b0761b0354d9142c9))
* **commitlint:** aumenta limite de subject e header para acomodar commits existentes ([96c953a](https://github.com/pabloedusilva/Indios/commit/96c953a01a2f151a4b2eccb7e9e5acd90c5dd5d8))
* **pagamento:** corrige erro differential_pricing e estabiliza checkout ([f023f4a](https://github.com/pabloedusilva/Indios/commit/f023f4a461803e274cde8eba636b197442f04165))
* corrige problema estrutural que desmontava ModalSucesso junto com o banner antes do tempo esperado ([c168f1f](https://github.com/pabloedusilva/Indios/commit/c168f1f0d933aae1bd4be96ddc200fb42846acbc))
* corrige transição de vídeos evitando vazamento de fundo durante crossfade ([38f1567](https://github.com/pabloedusilva/Indios/commit/38f15670ca0270a4f83a2fc19b33e6c3390647dd))
* corrigir processamento do webhook do Mercado Pago ([c681d0b](https://github.com/pabloedusilva/Indios/commit/c681d0bc5dc590d57d7828e028c644261ac15930))
* **pagamentos:** corrigir webhook PIX e garantir atualização de status no banco ([7bbbabc](https://github.com/pabloedusilva/Indios/commit/7bbbabcbc1096be29f30bd6a0d3fa6472cac6359))
* elimina flicker do banner ao aguardar resposta da API com delay de 600ms ([c326669](https://github.com/pabloedusilva/Indios/commit/c326669667c48fd1e9130a59982a466976232d72))
* estabiliza pipelines do CI ajustando instalação, Vitest e compatibilidade de bindings ([9b677d7](https://github.com/pabloedusilva/Indios/commit/9b677d753d45d8c395115ceafa61a454e78daa2c))
* **ci:** ignora husky no ambiente de CI para evitar erro no npm ci ([a78ed1b](https://github.com/pabloedusilva/Indios/commit/a78ed1b81fff906da127fd44b2f949c8fa1ecd15))
* **ci:** ignora package-lock.json no install para resolver bindings nativos do Linux ([73a3742](https://github.com/pabloedusilva/Indios/commit/73a37421ad183fe3571922cd99fb3057ee3ca02a))
* permitir cookies cross-domain com sameSite=none ([3ee53a6](https://github.com/pabloedusilva/Indios/commit/3ee53a6236ef996d74e80c4db4da42c5201ee99e))
* remove onClose das dependências do useEffect e utiliza ref para evitar reset do timer no ModalSucess ([3374d10](https://github.com/pabloedusilva/Indios/commit/3374d10fb27aa17eafb8236aeff03fd588906c77))
* **ci:** remove plugin do semantic-release e ajusta pipeline ([58448ca](https://github.com/pabloedusilva/Indios/commit/58448ca53d04cb0775b1f8f274f45f81747ed39a))
* resolve crash ao não haver dados, removendo componente inexistente e garantindo fallback com KPIs zerados ([a3c6592](https://github.com/pabloedusilva/Indios/commit/a3c6592feb51deaf914fb97ae2c93625e8371b59))
* resolver 404 e erro de login em produção ([db92202](https://github.com/pabloedusilva/Indios/commit/db922022e6ac58d81641a59e04498b98aeb4ff0c))
* **ci:** usa npm install nos jobs de teste para resolver bindings nativos no Linux ([1e84a6c](https://github.com/pabloedusilva/Indios/commit/1e84a6c0c29f11430c99690a2e26a64af7ebef17))
* usar URL completa do backend em authService ([79f4792](https://github.com/pabloedusilva/Indios/commit/79f4792b3232b13cd8e1f0ac2a57bf0cf9e6fb06))


### Melhorias de Performance

* melhora reprodução de vídeos com buffer duplo, preload e fallback de carregamento ([0e065a7](https://github.com/pabloedusilva/Indios/commit/0e065a7cd3b270028fa181de005fe8ae9945fab4))
* otimiza reprodução de vídeos evitando remount e pré-carregando próximo ([278412d](https://github.com/pabloedusilva/Indios/commit/278412d92dd62242718c65fc268e4cc1705a2860))


### Refatorações

* agenda limpeza mensal para dia 24 às 03h e remove logs desnecessários ([e9ce642](https://github.com/pabloedusilva/Indios/commit/e9ce6426a59658bef8e3b38e79b72c19dc84e8f4))
* **modal:** ajustes gerais, correções e melhorias no modal de bloqueio ([08166e9](https://github.com/pabloedusilva/Indios/commit/08166e9a4b0c441063bfef97ed0bf73fd4b726fc))
* extrai CheckIcon, organiza keyframes e implementa animação progressiva de sucesso ([6267e84](https://github.com/pabloedusilva/Indios/commit/6267e846a5d21e8c30e4765fa924570e3137005a))
* introduz PixPaymentContext para unificar estado, move ModalSucesso para Layout e remove gerenciamento duplicado no Banner ([8e4afa8](https://github.com/pabloedusilva/Indios/commit/8e4afa8805576621172ba514949ec6a097af0bb1))
* migra relatórios de arquivos para banco, remove filesystem e implementa geração de PDF em memória ([5e69755](https://github.com/pabloedusilva/Indios/commit/5e697557dc21e79ddae202f846e1c66438e147c8))
* remove condicional desnecessário do badge de status do PIX ([9f3ac7f](https://github.com/pabloedusilva/Indios/commit/9f3ac7f80736d6a49de5309628403a63030cc7cf))
* remove feedback visual de polling, limpa imports/props não utilizados e padroniza timer para hh:mm:ss ([f973109](https://github.com/pabloedusilva/Indios/commit/f973109c9ddac9f5ab40e983d12bc4e8a72c5475))
* remove título do cupom mantendo apenas logo e slogan ([b40f314](https://github.com/pabloedusilva/Indios/commit/b40f31454f66209e50473b4661ef8588c077797c))
* simplifica background removendo vídeos e utilizando imagem estática com overlay escuro ([740cce0](https://github.com/pabloedusilva/Indios/commit/740cce0a14da7ce961ffcd7b3282334b6afa05fb))
* simplifica UI removendo botão de exclusão e ajusta botão principal para w-full ([ae990e5](https://github.com/pabloedusilva/Indios/commit/ae990e5a6af30e856d4e1a9ff1a179910e737b09))

## v1.0.0 (19/04/2026)

[Ver release](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.0.0)

[1.0.0](https://github.com/pabloedusilva/IndiosManager/releases/tag/v1.0.0) (2026-04-19)

## [1.0.0](https://github.com/pabloedusilva/Indios/releases/tag/v1.0.0) (2026-05-11)


### Primeira Versão Estável

Esta release marca a primeira versão estável do sistema Indios Churrasco Gourmet.

A aplicação fornece um dashboard para gerenciamento de pedidos em tempo real e impressão de cupons fiscais, promovendo maior eficiência operacional e organização no atendimento.


### Funcionalidades

* gerenciamento de pedidos em tempo real
* impressão de cupons fiscais
* dashboard administrativo
* interface simples, moderna e eficiente
* fluxo otimizado para atendimento rápido


### Observações

* versão pronta para uso em ambiente de produção
* estrutura preparada para futuras expansões
* futuras atualizações incluirão melhorias de desempenho e novas funcionalidades

<div align="center" style="display: flex; gap: 10px; justify-content: center;">
  <img src="https://github.com/user-attachments/assets/f023200e-a24c-4500-a38f-ad84c80ca030" width="49%" />
  <img src="https://github.com/user-attachments/assets/9e4f5da2-6d13-4d8a-a7c0-30a1e5fa6b3b" width="49%" />
</div>

---

## Tipos de Mudanças

- **Novas Funcionalidades** - Novos recursos adicionados
- **Melhorias** - Melhorias em recursos existentes
- **Correções** - Correções de bugs
- **Refatorações** - Mudanças de código sem alterar funcionalidade
- **Documentação** - Mudanças na documentação
- **Testes** - Adição ou correção de testes
- **Infraestrutura** - Mudanças em build, CI/CD, dependências
- **BREAKING CHANGES** - Mudanças incompatíveis com versões anteriores

---

## Versionamento Semântico

Este projeto segue o [Semantic Versioning](https://semver.org/lang/pt-BR/):

- **MAJOR** (X.0.0) - Mudanças incompatíveis na API
- **MINOR** (0.X.0) - Novas funcionalidades mantendo compatibilidade
- **PATCH** (0.0.X) - Correções de bugs mantendo compatibilidade

---

## Como Contribuir

Para adicionar uma entrada ao changelog:

1. Faça commits seguindo [Conventional Commits](https://www.conventionalcommits.org/)
2. O changelog será atualizado automaticamente pelo semantic-release
3. Formato dos commits:
   - `feat:` - Nova funcionalidade (MINOR)
   - `fix:` - Correção de bug (PATCH)
   - `feat!:` ou `BREAKING CHANGE:` - Mudança incompatível (MAJOR)
   - `docs:` - Documentação
   - `style:` - Formatação
   - `refactor:` - Refatoração
   - `test:` - Testes
   - `chore:` - Manutenção

---

## Links Úteis

- [Repositório](https://github.com/pabloedusilva/IndiosManager)
- [Issues](https://github.com/pabloedusilva/IndiosManager/issues)
- [Pull Requests](https://github.com/pabloedusilva/IndiosManager/pulls)
- [Releases](https://github.com/pabloedusilva/IndiosManager/releases)
- [Documentação](https://github.com/pabloedusilva/IndiosManager#readme)

---

**Nota**: Este changelog é gerado e mantido automaticamente pelo [semantic-release](https://github.com/semantic-release/semantic-release).
