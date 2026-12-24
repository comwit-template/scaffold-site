'use client'

import { useRouter } from 'next/navigation'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { cellButton, PageTitle, Plank, useBuild, useContent } from '@/services/app/_components'
import { Check } from '../home/check'
import styles from './services.module.css'

export default function ServicesPage() {
  const router = useRouter()
  const { services } = useContent()
  const { actions } = useBuild()
  return (
    <>
      <PageTitle>{siteCopy.nav.services}</PageTitle>
      {services.map(({ title, body, uses, image }, index) => (
        <section key={title} id={`s${index + 1}`} className={styles.floor}>
          <div className={styles.row}>
            <img
              src={image.url}
              alt={title}
              width={image.width}
              height={image.height}
              loading={index ? 'lazy' : 'eager'}
            />
            <div>
              <h2 className="type-title">{title}</h2>
              <p className="type-body mt-[0.8em]">{body}</p>
              <ul>
                {uses.map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
              <Button
                variant="plain"
                size="none"
                className={cellButton()}
                onClick={() => {
                  actions.setKind(title)
                  router.push('/contact')
                }}
              >
                <span>{title} 문의</span>
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
          <Plank />
        </section>
      ))}
      <Check />
    </>
  )
}
