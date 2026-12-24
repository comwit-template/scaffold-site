'use client'

import { siteCopy } from '@/lib/site'
import { PageTitle } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'

export default function ContactPage() {
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  return (
    <>
      <PageTitle title={siteCopy.titles.contact}>{siteCopy.nav.contact}</PageTitle>
      {inquiry.sent ? (
        <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
      ) : (
        <ContactForm />
      )}
    </>
  )
}
