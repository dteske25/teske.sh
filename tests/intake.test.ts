import { readFile } from 'node:fs/promises'
import { Miniflare, convertV4MiniflareOptions } from 'miniflare'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import worker from '../worker/index'
import { projectTypes } from '../src/intake'

const simulator = new Miniflare(
  convertV4MiniflareOptions({
    modules: true,
    script: 'export default { fetch() { return new Response(null) } }',
    d1Databases: ['DB'],
  }),
)

const send = vi.fn(async () => {})
const env = {
  DB: undefined as unknown as D1Database,
  ASSETS: { fetch: async () => new Response('Consulting site') },
  INQUIRY_EMAIL: { send },
  LOCAL_ADMIN_PASSWORD: 'test-password',
}
const context = { waitUntil: (promise: Promise<unknown>) => pending.push(promise) }
const pending: Promise<unknown>[] = []
const authorization = 'Basic ' + btoa('admin:test-password')

const submit = (body: object) =>
  worker.fetch(
    new Request('https://teske.sh/api/inquiries', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://teske.sh' },
      body: JSON.stringify(body),
    }),
    env as unknown as Parameters<typeof worker.fetch>[1],
    context as unknown as ExecutionContext,
  )

beforeAll(async () => {
  const database = await simulator.getD1Database('DB')
  const migration = await readFile(
    new URL('../migrations/0001_intake.sql', import.meta.url),
    'utf8',
  )
  const statements = migration
    .split(';')
    .map((statement) => statement.trim())
    .filter(Boolean)
  await database.batch(statements.map((statement) => database.prepare(statement)))
  env.DB = database as unknown as D1Database
})

afterAll(async () => {
  await simulator.dispose()
})

describe('the consulting intake Worker', () => {
  it('persists an inquiry, deduplicates retries, and sends one alert', async () => {
    const id = crypto.randomUUID()
    const body = {
      inquiryId: id,
      name: 'Sample Client',
      email: 'sample@example.com',
      company: '',
      projectType: projectTypes[0],
      goal: 'Build a small consulting site.',
      timing: '',
    }
    expect((await submit(body)).status).toBe(201)
    expect((await submit(body)).status).toBe(201)
    await Promise.all(pending)
    const result = await env.DB.prepare('SELECT name, project_type FROM inquiries WHERE id = ?')
      .bind(id)
      .all()
    expect(result.results).toEqual([{ name: body.name, project_type: body.projectType }])
    expect(send).toHaveBeenCalledTimes(1)

    const adminRequest = new Request('http://localhost/api/admin/inquiries', {
      headers: { authorization },
    })
    const response = await worker.fetch(
      adminRequest,
      env as unknown as Parameters<typeof worker.fetch>[1],
      context as unknown as ExecutionContext,
    )
    expect(response.status).toBe(200)
    const { items } = await response.json()
    expect(items).toEqual([expect.objectContaining({ id, name: body.name, lead_status: 'New' })])
  })

  it('rejects incomplete inquiries and keeps the private portal protected', async () => {
    expect((await submit({ name: 'Incomplete request' })).status).toBe(400)
    const response = await worker.fetch(
      new Request('https://teske.sh/api/admin/inquiries'),
      env as unknown as Parameters<typeof worker.fetch>[1],
      context as unknown as ExecutionContext,
    )
    expect(response.status).toBe(403)
    expect(response.headers.get('Cache-Control')).toBe('no-store')
  })
})
