'use client'

import Link from 'next/link'
import { workLine, type WorkView } from '@/lib/site'
import styles from './rise-photo.module.css'

export function WorkCard({ work, large = false }: { work: WorkView; large?: boolean }) {
  const [before, during] = work.photos
  return (
    <Link href={`/works/${work.id}`} className="group block outline-offset-8">
      <div className={`${styles.photo} ${styles.card}`}>
        {[before, during].map(({ label, image }, index) => (
          <img
            key={image.url}
            className={index ? styles.up : undefined}
            src={large ? image.url : (image.thumb ?? image.url)}
            width={image.width}
            height={image.height}
            alt={`${work.title} ${label}`}
            loading="lazy"
          />
        ))}
        <i aria-hidden="true" />
      </div>
      <h3 className="type-heading mt-[0.9em] underline-offset-[0.26em] group-hover:underline group-hover:decoration-[0.05em]">
        {work.title}
      </h3>
      <p className="mt-1.5 text-[16px] text-quiet">{workLine(work)}</p>
    </Link>
  )
}
