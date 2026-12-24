'use client'

import { Blueprint } from './blueprint'
import { Check } from './check'
import { Hero } from './hero'
import { Services } from './services'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Blueprint />
      <Works />
      <Check />
    </>
  )
}
