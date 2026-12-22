import type { ComponentType } from 'react'
import { S01Cover } from './S01Cover'
import { S02Background } from './S02Background'
import { S03Problem } from './S03Problem'
import { S04Opportunity } from './S04Opportunity'
import { S05Solution } from './S05Solution'
import { S06HowItWorks } from './S06HowItWorks'
import { S07Services } from './S07Services'
import { S08Trust } from './S08Trust'
import { S09Impact } from './S09Impact'
import { S10Implementation } from './S10Implementation'
import { S11Closing } from './S11Closing'

export type SlideDefinition = {
  id: string
  /** Shown in the presenter bar and the overview grid. */
  title: string
  component: ComponentType
}

export const SLIDES: SlideDefinition[] = [
  { id: 'cover', title: 'Cover', component: S01Cover },
  { id: 'background', title: 'Latar Belakang', component: S02Background },
  { id: 'problem', title: 'The Problem', component: S03Problem },
  { id: 'opportunity', title: 'The Opportunity', component: S04Opportunity },
  { id: 'solution', title: 'Our Solution', component: S05Solution },
  { id: 'how-it-works', title: 'How It Works', component: S06HowItWorks },
  { id: 'services', title: 'Our Services', component: S07Services },
  { id: 'trust', title: 'Trust & Safety', component: S08Trust },
  { id: 'impact', title: 'Expected Impact', component: S09Impact },
  { id: 'implementation', title: 'Implementation Strategy', component: S10Implementation },
  { id: 'closing', title: 'Closing', component: S11Closing },
]
