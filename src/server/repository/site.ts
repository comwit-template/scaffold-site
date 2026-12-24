import 'server-only'
import { eq } from 'drizzle-orm'
import type { SiteContent } from '@/lib/site'
import { getDb } from '@/server/db'
import { siteProfile } from '@/server/db/schema'

const MAIN = 'main'

/** 업체 정보와 화면 문구. 아직 옮기지 않았으면 null. */
async function find(): Promise<SiteContent | null> {
  const db = await getDb()
  const [row] = await db.select().from(siteProfile).where(eq(siteProfile.id, MAIN))
  if (!row) return null
  const { name, phone, email, owner, businessNumber, address, area, hours, license, page } = row
  return { company: { name, phone, email, owner, businessNumber, address, area, hours, license }, ...page }
}

async function save({ company, ...page }: SiteContent): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const values = { ...company, page, updatedAt: now }
  await db
    .insert(siteProfile)
    .values({ id: MAIN, createdAt: now, ...values })
    .onConflictDoUpdate({ target: siteProfile.id, set: values })
}

export const siteRepository = { find, save }
