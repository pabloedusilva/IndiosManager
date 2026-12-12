# Política de Segurança

## Como reportar uma vulnerabilidade

Se você encontrou uma possível vulnerabilidade neste projeto, **não abra uma
issue pública nem divulgue detalhes** (payloads, credenciais, dados de
usuários) em canais públicos.

Reporte de forma privada:

1. Use o recurso **Report a vulnerability** do GitHub, na aba **Security**
   deste repositório (private vulnerability reporting), se estiver habilitado; ou
2. Entre em contato diretamente com o mantenedor do projeto por um canal
   privado já conhecido.

Inclua, se possível: descrição resumida do problema, onde ele ocorre
(rota/tela), impacto estimado e passos mínimos para reproduzir — sem anexar
segredos reais nem dados pessoais de terceiros.

Não prometemos prazo fixo de resposta ou correção: cada relato é avaliado
conforme gravidade e impacto, e correções são priorizadas a partir dessa
avaliação. Pedimos que aguarde a correção antes de qualquer divulgação
pública.

## Práticas do projeto

- Segredos ficam fora do Git: arquivos `.env*` são ignorados em qualquer
  pasta, com exceção apenas de `backend/.env.example` (modelo sem
  credenciais) e dos arquivos públicos `frontend/.env.development` e
  `frontend/.env.production` (somente variáveis `VITE_*`, visíveis no
  navegador). Um hook de pre-commit bloqueia o commit de outros `.env*`.
- Dependências são atualizadas via Dependabot (npm e GitHub Actions), com
  revisão manual dos PRs.
- O código passa por análise estática com CodeQL (JavaScript/TypeScript).
- Workflows do GitHub Actions rodam com permissões mínimas
  (`contents: read` por padrão; escrita apenas nos jobs que publicam
  sincronizações/releases).
- Commits seguem Conventional Commits e releases são geradas pelo
  semantic-release, mantendo rastreabilidade das mudanças.

## Checklist operacional (fora do código)

Itens que dependem de configuração/infraestrutura e **não** são resolvidos
apenas pelo código deste repositório:

- [ ] Backup do banco de dados com **restauração testada** periodicamente
- [ ] Ambiente de staging/homologação separado de produção
- [ ] Monitoramento e alertas (erros, indisponibilidade, uso anômalo)
- [ ] Habilitar no GitHub: secret scanning, push protection e private
      vulnerability reporting
- [ ] Rotacionar segredos periodicamente e sempre que houver suspeita de
      vazamento (tokens, chaves de API, senha do banco, JWT secret)
- [ ] Ativar a CSP definitiva após período de observação em Report-Only,
      sem violações relevantes
- [ ] Autenticação em dois fatores (2FA) para administradores — fase 2
- [ ] Confirmar no Render qual é o blueprint/serviço de produção vigente,
      para não duplicar serviços a partir dos `render.yaml` existentes
