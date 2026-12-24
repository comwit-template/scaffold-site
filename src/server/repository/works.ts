import 'server-only'
import { and, count, desc, eq, isNull } from 'drizzle-orm'
import type { WorkInput } from '@/lib/site'
import { getDb } from '@/server/db'
import { works } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Work = typeof works.$inferSelect

/** 최근에 등록한 순서. 고객 화면은 공개한 것만 본다. */
async function findAll(
  filter: { publishedOnly: boolean },
  { page, limit }: PageRequest,
): Promise<Pageable<Work>> {
  const db = await getDb()
  const where = and(
    isNull(works.deletedAt),
    filter.publishedOnly ? eq(works.published, true) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(works)
      .where(where)
      .orderBy(desc(works.createdAt), desc(works.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(works).where(where),
  ])
  return toPage(items, total, { page, limit })
}

async function findById(id: string): Promise<Work | null> {
  const db = await getDb()
  const [work] = await db
    .select()
    .from(works)
    .where(and(eq(works.id, id), isNull(works.deletedAt)))
  return work ?? null
}

/** 견본을 옮길 때 쓴다. 관리자가 지운 현장도 이미 있던 것으로 본다. */
async function exists(id: string): Promise<boolean> {
  const db = await getDb()
  const rows = await db.select({ id: works.id }).from(works).where(eq(works.id, id))
  return rows.length > 0
}

async function create(input: WorkInput, id = uuid(), now = new Date()): Promise<string> {
  const db = await getDb()
  await db.insert(works).values({ ...input, id, createdAt: now, updatedAt: now })
  return id
}

async function update(id: string, input: WorkInput): Promise<void> {
  const db = await getDb()
  await db
    .update(works)
    .set({ ...input, updatedAt: new Date() })
    .where(and(eq(works.id, id), isNull(works.deletedAt)))
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(works).set({ deletedAt: new Date() }).where(eq(works.id, id))
}

export const workRepository = { findAll, findById, exists, create, update, remove }
