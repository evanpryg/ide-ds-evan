import type { ComponentType } from 'react'
import { S01Cover } from './S01Cover'
import { S02Problem } from './S02Problem'
import { S03Opportunity } from './S03Opportunity'
import { S04Solution } from './S04Solution'
import { S05HowItWorks } from './S05HowItWorks'
import { S06Services } from './S06Services'
import { S07Trust } from './S07Trust'
import { S08Impact } from './S08Impact'
import { S09Implementation } from './S09Implementation'
import { S10Closing } from './S10Closing'

export type SlideDefinition = {
  id: string
  /** Shown in the presenter bar and the overview grid. */
  title: string
  component: ComponentType
}

export const SLIDES: SlideDefinition[] = [
  { id: 'cover', title: 'Cover', component: S01Cover },
  { id: 'problem', title: 'The Problem', component: S02Problem },
  { id: 'opportunity', title: 'The Opportunity', component: S03Opportunity },
  { id: 'solution', title: 'Our Solution', component: S04Solution },
  { id: 'how-it-works', title: 'How It Works', component: S05HowItWorks },
  { id: 'services', title: 'Our Services', component: S06Services },
  { id: 'trust', title: 'Trust & Safety', component: S07Trust },
  { id: 'impact', title: 'Expected Impact', component: S08Impact },
  { id: 'implementation', title: 'Implementation Strategy', component: S09Implementation },
  { id: 'closing', title: 'Closing', component: S10Closing },
]
