export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'en', WorksLang> = {
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit',
    detailPlaceholder: 'Your work description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'section-1',
        no: '01',
        title: '',
        tagline: '',
        items: [],
      },
      {
        id: 'section-2',
        no: '02',
        title: '',
        tagline: '',
        items: [],
      },
      {
        id: 'section-3',
        no: '03',
        title: '',
        tagline: '',
        items: [],
      },
      {
        id: 'section-4',
        no: '04',
        title: '',
        tagline: '',
        items: [],
      },
    ],
  },
}

export const SECTION_COVERS: Record<string, string> = {
  'section-1': `${import.meta.env.BASE_URL}works/covers/section-1.jpg`,
  'section-2': `${import.meta.env.BASE_URL}works/covers/section-2.jpg`,
  'section-3': `${import.meta.env.BASE_URL}works/covers/section-3.jpg`,
  'section-4': `${import.meta.env.BASE_URL}works/covers/section-4.jpg`,
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}