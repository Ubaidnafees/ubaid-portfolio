export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
  copyValue?: string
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
        id: 'gaming',
        no: '01',
        title: 'Gaming',
        tagline: 'Gameplay & highlight edits',
        items: [
          { name: 'I Experienced a REAL JINN Incident', link: 'https://www.youtube.com/watch?v=86CtBi69cBw' },
          { name: 'Try Not to Crash or GET SHOCKED', link: 'https://www.youtube.com/watch?v=e4IrcVNBaGg' },
        ],
      },
      {
        id: 'faceless',
        no: '02',
        title: 'Faceless',
        tagline: 'Faceless channel edits',
        items: [
          { name: 'I Ranked Hazbin Hotel Fancomics By How Disturbing They Are', link: 'https://www.youtube.com/watch?v=LjOH2w3yQkU' },
          { name: 'So This Is Why Every Sonic Character Wears Gloves', link: 'https://www.youtube.com/watch?v=MrZIv-Y1_-I' },
          { name: 'How Old Is Every Sonic Character?!', link: 'https://www.youtube.com/watch?v=UHD7nuxMANA' },
        ],
      },
      {
        id: 'talking-head',
        no: '03',
        title: 'Talking Head',
        tagline: 'On-camera / talking head edits',
        items: [],
      },
      {
        id: 'contact',
        no: '04',
        title: 'Contact',
        tagline: "Let's work together",
        items: [
          { name: 'Upwork', link: 'https://www.upwork.com/freelancers/~0172f4ff63082e3b5b?mp_source=share' },
          { name: 'Email', link: 'mailto:ubaidnafees@gmail.com', copyValue: 'ubaidnafees@gmail.com' },
          { name: 'WhatsApp', link: 'https://wa.me/923194961951', copyValue: '+92 319 4961951' },
          { name: 'Instagram', link: 'https://www.instagram.com/the.ubaidraza/' },
          { name: 'Twitter / X', link: 'https://x.com/UbaidRaza58' },
        ],
      },
    ],
  },
}

export const SECTION_COVERS: Record<string, string> = {
  gaming: `${import.meta.env.BASE_URL}works/covers/gaming.jpg`,
  faceless: `${import.meta.env.BASE_URL}works/covers/faceless.jpg`,
  'talking-head': `${import.meta.env.BASE_URL}works/covers/talking-head.jpg`,
  contact: `${import.meta.env.BASE_URL}works/covers/contact.jpg`,
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}