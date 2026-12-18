import * as V4 from './v4.ts'

export * as Latest from './latest.ts'
export type { ProjectUnion } from './union.ts'
export * as V1 from './v1.ts'
export * as V2 from './v2.ts'
export * as V3 from './v3.ts'
export * as V4 from './v4.ts'
export * as V5 from './v5.ts'
export { validate } from './validate.js'

export interface Info {
  projectIds: {
    [projectId: string]: string
  }
  hidden: boolean
  filename: string
  image: string | null
  changelog: string | null
  name: string
  description: string
  artist?: string | null
  info?: string | null
  website?: string | null
  cardsLink?: string | null
  scenarioCount: number
  investigatorCount: number
  authors: string[]
  statuses: string[]
  tags: string[]
  lang: string
  created: string
  updated: string
  options: {
    name: string
    parts: {
      name: string
      count: number
      enabled: boolean
      size: string
    }[]
  }[]
}

export interface Data {
  options: V4.Option[]
}
