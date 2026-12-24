'use client'

import { useRouter } from 'next/navigation'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { actionButton, PageTitle, useBuild, useContent } from '@/services/app/_components'
import { Check } from '../home/check'
import styles from './services.module.css'

export default function ServicesPage() {
  const router = useRouter()
  const { services } = useContent()
  const { actions } = useBuild()
  return (
    <>
      <PageTitle title={siteCopy.titles.services}>{siteCopy.nav.services}</PageTitle>
      {services.map(({ title, body, uses, image }, index) => (
        <section key={title} id={`s${index + 1}`} className={styles.row}>
            <img
              src={image.url}
              alt={title}
              width={image.width}
              height={image.height}
              loading={index ? 'lazy' : 'eager'}
            />
            <div>
              <h2 className="text-[clamp(30px,3.2vw,54px)] leading-[1.2] font-semibold tracking-[-0.045em]">{title}</h2>
              <p className="type-body mt-[0.8em]">{body}</p>
              <ul>
                {uses.map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
              <Button
                variant="plain"
                size="none"
                className={actionButton()}
                onClick={() => {
                  actions.setKind(title)
                  router.push('/contact')
                }}
              >
                {title} 문의
                <ArrowRightIcon />
              </Button>
            </div>
        </section>
      ))}
      <Check />
    </>
  )
}
