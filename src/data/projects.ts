import 'server-only'
import type { Locale, Localized } from '@/lib/i18n'
import { projectPath } from '@/lib/routes'

interface SlideImage {
  src: `/${string}`
  width: number
  height: number
}

export interface FlowStep {
  title: string
  /** Lines are not wrapped; keep each under about 50 characters. */
  details?: readonly string[]
}

/** `alt` describes what the slide shows; `caption` says what it is evidence of. */
export type ProjectSlide = { id: string; alt: string; caption: string } & (
  | { kind: 'flow'; steps: readonly FlowStep[] }
  | { kind: 'extraction'; image: SlideImage; imageLabel: string; code: string; codeLabel: string }
  | { kind: 'table'; title: string; columns: readonly string[]; rows: readonly (readonly string[])[]; note: string }
  | { kind: 'image'; image: SlideImage; mobileImage?: SlideImage }
)

export interface ProjectVersion {
  slug: string
  title: string
  description: string
  /** Each section is a paragraph (`text`) or a bullet list (`items`). */
  sections: readonly ({ title: string } & ({ text: string } | { items: readonly string[] }))[]
  links: readonly { label: string; href: string }[]
  /** Slides for the project page carousel; it is hidden when there are none. */
  slides?: readonly ProjectSlide[]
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

// Excerpt of evals/data/ground-truth.json for nf-001; the latest eval run returned the same values.
const receiptExtractionExcerpt = `{
  "type": "CF-e SAT",
  "document": {
    "number": "048213",
    "accessKey": "35260331840276000101590001845260482133177255",
    "issuedAt": "2026-03-04T12:47:19-03:00",
    …
  },
  "issuer": {
    "legalName": "Sabor da Vila Restaurante Ltda",
    "cnpj": "31.840.276/0001-01",
    …
  },
  "items": [
    {
      "description": "PRATO EXECUTIVO FILE DE FRANGO",
      "totalPrice": 38.9,
      "isPotentiallyNonReimbursable": false,
      …
    },
    …
  ],
  "totals": { "subtotal": 57.4, "surcharge": 5.74, "total": 63.14, … },
  "payments": [
    { "method": "CARTAO_CREDITO", "amountPaid": 63.14, "change": 0 }
  ],
  …
}`

const reembolsaaiImages = {
  receipt: { src: '/projects/reembolsaai/receipt-nf-001.png', width: 720, height: 1487 },
  swagger: { src: '/projects/reembolsaai/swagger-endpoints-desktop.png', width: 1520, height: 1200 },
  swaggerMobile: { src: '/projects/reembolsaai/swagger-endpoints-mobile.png', width: 840, height: 1450 },
} as const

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
        slides: [
          {
            id: 'flow',
            kind: 'flow',
            alt: 'Diagrama em cinco etapas, de cima para baixo: comprovante enviado pelo funcionário; LLM extrai os dados em saída estruturada; recomendação de aprovar, revisar ou rejeitar; validação em código dos dígitos verificadores e das regras de orçamento; decisão final do gestor.',
            caption: 'Do comprovante à decisão: a LLM extrai e recomenda, o código valida, o gestor decide.',
            steps: [
              { title: 'Comprovante enviado pelo funcionário' },
              { title: 'LLM extrai os dados', details: ['saída estruturada (Zod)'] },
              { title: 'Recomendação', details: ['aprovar, revisar ou rejeitar'] },
              { title: 'Validação em código', details: ['dígitos verificadores de CNPJ e chave de acesso,', 'regras de orçamento'] },
              { title: 'Decisão final do gestor' },
            ],
          },
          {
            id: 'extraction',
            kind: 'extraction',
            alt: 'Cupom fiscal fictício CF-e SAT do Restaurante Sabor da Vila, com três itens e valor total de R$ 63,14, exibido ao lado do JSON extraído com tipo do documento, chave de acesso, emissor, itens, totais e pagamento.',
            caption: 'Saída estruturada validada com Zod a partir de um comprovante do conjunto de evals.',
            image: reembolsaaiImages.receipt,
            imageLabel: 'Comprovante nf-001',
            code: receiptExtractionExcerpt,
            codeLabel: 'Saída estruturada (trecho)',
          },
          {
            id: 'evals',
            kind: 'table',
            alt: 'Tabela com os resultados da execução de 12/12/2026: extração, recomendação com a extração de referência, recomendação ponta a ponta e aprovações indevidas.',
            caption: 'Última execução dos evals: 100% dos 360 campos extraídos corretos, 93,3% de acerto nas recomendações e nenhuma aprovação indevida.',
            title: 'Execução de 12/12/2026 com claude-haiku-5-5',
            columns: ['Medição', 'Acertos', 'Taxa'],
            rows: [
              ['Extração (campos comparados)', '360 / 360', '100%'],
              ['Recomendação com a extração de referência', '42 / 45', '93,3%'],
              ['Recomendação ponta a ponta', '42 / 45', '93,3%'],
              ['Aprovações indevidas', '0', ''],
            ],
            note: '15 comprovantes, 3 repetições por caso, 135 chamadas concluídas sem erros. Fonte: README do repositório.',
          },
          {
            id: 'swagger',
            kind: 'image',
            alt: 'Captura da documentação Swagger do ReembolsaAI com os endpoints de autenticação (login, cadastro, refresh, logout e perfil) e de reembolsos (listagem, envio de comprovante, reprocessamento e decisão do gestor).',
            caption: 'API publicada, com documentação interativa para testar pelo navegador.',
            image: reembolsaaiImages.swagger,
            mobileImage: reembolsaaiImages.swaggerMobile,
          },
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
        slides: [
          {
            id: 'flow',
            kind: 'flow',
            alt: 'Five-step diagram, top to bottom: receipt submitted by the employee; LLM extracts the data as structured output; recommendation to approve, review, or reject; validation in code of check digits and budget rules; the manager’s final decision.',
            caption: 'From receipt to decision: the LLM extracts and recommends, code validates, the manager decides.',
            steps: [
              { title: 'Receipt submitted by the employee' },
              { title: 'LLM extracts the data', details: ['structured output (Zod)'] },
              { title: 'Recommendation', details: ['approve, review, or reject'] },
              { title: 'Validation in code', details: ['check digits for CNPJ and access key,', 'budget rules'] },
              { title: 'Manager’s final decision' },
            ],
          },
          {
            id: 'extraction',
            kind: 'extraction',
            alt: 'Fictitious CF-e SAT fiscal receipt from Restaurante Sabor da Vila, with three items and a total of R$ 63.14, shown next to the extracted JSON with document type, access key, issuer, items, totals, and payment.',
            caption: 'Structured output validated with Zod from a receipt in the eval set.',
            image: reembolsaaiImages.receipt,
            imageLabel: 'Receipt nf-001',
            code: receiptExtractionExcerpt,
            codeLabel: 'Structured output (excerpt)',
          },
          {
            id: 'evals',
            kind: 'table',
            alt: 'Table with the results of the 2026-12-12 run: extraction, recommendation using the ground-truth extraction, end-to-end recommendation, and false approvals.',
            caption: 'Latest eval run: 100% of 360 extracted fields correct, 93.3% of recommendations right, and zero false approvals.',
            title: '2026-12-12 run with claude-haiku-5-5',
            columns: ['Measurement', 'Correct', 'Rate'],
            rows: [
              ['Extraction (compared fields)', '360 / 360', '100%'],
              ['Recommendation using the ground-truth extraction', '42 / 45', '93.3%'],
              ['End-to-end recommendation', '42 / 45', '93.3%'],
              ['False approvals', '0', ''],
            ],
            note: '15 receipts, 3 repetitions per case, 135 calls completed without errors. Source: the repository README.',
          },
          {
            id: 'swagger',
            kind: 'image',
            alt: 'Screenshot of the ReembolsaAI Swagger documentation listing the authentication endpoints (login, register, refresh, logout, and profile) and the reimbursement endpoints (list, receipt submission, reprocessing, and manager decision).',
            caption: 'Deployed API with interactive documentation you can try from the browser.',
            image: reembolsaaiImages.swagger,
            mobileImage: reembolsaaiImages.swaggerMobile,
          },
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
