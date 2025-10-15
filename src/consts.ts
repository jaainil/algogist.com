import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'Algogist',
  description:
    'Algogist delivers sharp AI news, algorithm deep dives, and no-BS tech insights. Stay ahead with fresh updates on AI, coding, and emerging technologies.',
  href: 'https://algogist.com',
  author: 'jainil',
  locale: 'en-US',
  featuredPostCount: 2,
  postsPerPage: 3,
}

export const NAV_LINKS: SocialLink[] = [
  {
    href: '/blog',
    label: 'blog',
  },
  {
    href: '/authors',
    label: 'authors',
  },
  {
    href: '/about',
    label: 'about',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://github.com/jaainil',
    label: 'GitHub',
  },
  {
    href: 'https://twitter.com/jaainil',
    label: 'Twitter',
  },
  {
    href: 'mailto:contact@algogist.com',
    label: 'Email',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Twitter: 'lucide:twitter',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
}
