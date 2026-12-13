import 'server-only'
import type { Locale, Localized } from '@/lib/i18n'
import { projectPath } from '@/lib/routes'

export interface ProjectVersion {
  slug: string
  title: string
  description: string
  /** Each section is a paragraph (`text`) or a bullet list (`items`). */
  sections: readonly ({ title: string } & ({ text: string } | { items: readonly string[] }))[]
  links: readonly { label: string; href: string }[]
}

interface Project {
  id: string
  icon?: `/${string}`
  /** Month the project was published, as `YYYY-MM`. */
  date: string
  stack: readonly string[]
  versions: Localized<ProjectVersion>
}

const reembolsaaiDemo = 'https://reembolsaai-production.up.railway.app/docs'
const reembolsaaiCode = 'https://github.com/guvdsz/reembolsaai'

export const projects: readonly Project[] = [
  {
    id: 'reembolsaai',
    date: '2026-12',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Claude (Vercel AI SDK)', 'Zod', 'Docker'],
    versions: {
      pt: {
        slug: 'reembolsaai',
        title: 'ReembolsaAI: API de reembolso com extração e recomendação por IA',
        description: 'API em que uma LLM lê o comprovante de despesa, extrai os dados em saída estruturada validada com Zod e recomenda aprovar, revisar ou rejeitar. A decisão final é do gestor.',
        sections: [
          {
            title: 'Como funciona',
            text: 'O funcionário envia o comprovante (JPEG, PNG, WebP ou PDF de até 5 MB). A IA extrai os dados e recomenda um resultado, e o gestor analisa o reembolso e registra a decisão final, com comentário opcional. Os dados ficam no PostgreSQL e os arquivos dos comprovantes no Supabase Storage.',
          },
          {
            title: 'Destaques',
            items: [
              'Criei evals com 15 comprovantes e gabarito, 3 repetições por caso. Na última execução: 100% dos 360 campos extraídos corretos, 93,3% de acerto nas recomendações e nenhuma aprovação indevida.',
              'Os evals mostraram o modelo aprovando 6 comprovantes com CNPJ ou chave de acesso fiscal inválidos. Movi a validação dos dígitos verificadores e as regras de orçamento para código.',
              'Autenticação JWT com access e refresh token, perfis de acesso e isolamento de dados por empresa; controle de concorrência com SELECT ... FOR UPDATE; detecção de comprovantes duplicados por hash e por CNPJ, data e valor.',
              'Tokens, custo e duração de cada chamada de IA registrados, com limite mensal de gasto por empresa. 73 testes unitários e teste de integração (Vitest), CI no GitHub Actions, Docker e deploy na Railway.',
            ],
          },
          {
            title: 'Sobre os evals',
            text: 'Cada comprovante passa por três medições: extração, recomendação usando a extração de referência e recomendação ponta a ponta com a extração do próprio modelo. A última execução (12/12/2026) usou claude-haiku-5-5, concluiu 135 chamadas sem erros e custou US$ 0,41. As divergências restantes são aprovações esperadas que o modelo rebaixou para revisão. Os 15 comprovantes são um conjunto de regressão, não evidência de desempenho em comprovantes inéditos.',
          },
          {
            title: 'Como testar',
            text: 'A documentação interativa (Swagger) permite testar a API pelo navegador. Entre com uma das contas de demonstração listadas no README em POST /auth/login e informe o accessToken em Authorize.',
          },
        ],
        links: [
          { label: 'Demo (Swagger)', href: reembolsaaiDemo },
          { label: 'Código', href: reembolsaaiCode },
        ],
      },
      en: {
        slug: 'reembolsaai',
        title: 'ReembolsaAI: expense reimbursement API with AI extraction and recommendation',
        description: 'An API where an LLM reads an expense receipt, extracts its data as structured output validated with Zod, and recommends approve, review, or reject. The manager makes the final decision.',
        sections: [
          {
            title: 'How it works',
            text: 'An employee submits a receipt (JPEG, PNG, WebP, or PDF up to 5 MB). AI extracts the receipt details and recommends an outcome, and a manager reviews the reimbursement and records the final decision, with an optional comment. Data is stored in PostgreSQL and receipt files in Supabase Storage.',
          },
          {
            title: 'Highlights',
            items: [
              'I built evals on 15 labeled receipts, 3 repetitions per case. Latest run: 100% of 360 extracted fields correct, 93.3% of recommendations right, and zero false approvals.',
              'The evals showed the model approving 6 receipts with an invalid CNPJ (company tax ID) or fiscal access key. I moved check-digit validation and budget rules into code.',
              'JWT authentication with access and refresh tokens, roles, and per-company data isolation; concurrency control with SELECT ... FOR UPDATE; duplicate receipt detection by file hash and by tax ID, date, and amount.',
              'Tokens, cost, and duration recorded for every AI call, with a monthly spending limit per company. 73 unit tests and an integration test (Vitest), CI on GitHub Actions, Docker, and deployment on Railway.',
            ],
          },
          {
            title: 'About the evals',
            text: 'Each receipt goes through three measurements: extraction, recommendation using the ground-truth extraction, and end-to-end recommendation using the model’s own extraction. The latest run (2026-12-12) used claude-haiku-5-5, completed 135 calls without errors, and cost US$0.41. The remaining mismatches are expected approvals that the model downgraded to review. The 15 receipts are a regression set, not evidence of performance on unseen receipts.',
          },
          {
            title: 'Try it',
            text: 'The interactive Swagger documentation lets you try the API from the browser. Sign in with one of the demo accounts listed in the README at POST /auth/login and paste the accessToken into Authorize.',
          },
        ],
        links: [
          { label: 'Demo (Swagger)', href: reembolsaaiDemo },
          { label: 'Code', href: reembolsaaiCode },
        ],
      },
    },
  },
]

export function projectPaths({ versions }: Project): Localized<string> {
  return {
    pt: projectPath('pt', versions.pt.slug),
    en: projectPath('en', versions.en.slug),
  }
}

export function getProject(locale: Locale, slug: string) {
  const project = projects.find(({ versions }) => versions[locale].slug === slug)
  return project && {
    version: project.versions[locale],
    date: project.date,
    stack: project.stack,
    paths: projectPaths(project),
  }
}
