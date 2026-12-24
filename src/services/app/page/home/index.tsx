'use client'

import { Blueprint } from './blueprint'
import { Build } from './build'
import { Check } from './check'
import { Hero } from './hero'
import { Services } from './services'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Build />
      <Blueprint />
      <Services />
      <Works />
      <Check />
    </>
  )
}
