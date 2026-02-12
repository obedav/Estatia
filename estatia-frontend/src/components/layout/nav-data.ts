export interface NavSubItem {
  label: string
  href: string
  description?: string
}

export interface NavGroup {
  title: string
  items: NavSubItem[]
}

export interface NavItem {
  label: string
  href: string
  children?: NavGroup[]
  icon?: 'sparkles'
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Buy',
    href: '/properties?type=sale',
    children: [
      {
        title: 'By Type',
        items: [
          { label: 'Houses', href: '/properties?type=sale&property=house' },
          { label: 'Flats & Apartments', href: '/properties?type=sale&property=flat' },
          { label: 'Duplexes', href: '/properties?type=sale&property=duplex' },
          { label: 'Land', href: '/properties?type=sale&property=land' },
          { label: 'Commercial', href: '/properties?type=sale&property=commercial-property' },
        ],
      },
      {
        title: 'Popular Locations',
        items: [
          { label: 'Lekki, Lagos', href: '/properties?type=sale&location=Lekki' },
          { label: 'Victoria Island', href: '/properties?type=sale&location=Victoria+Island' },
          { label: 'Ikoyi, Lagos', href: '/properties?type=sale&location=Ikoyi' },
          { label: 'Maitama, Abuja', href: '/properties?type=sale&location=Maitama' },
        ],
      },
    ],
  },
  {
    label: 'Rent',
    href: '/properties?type=rent',
    children: [
      {
        title: 'By Type',
        items: [
          { label: 'Flats & Apartments', href: '/properties?type=rent&property=flat' },
          { label: 'Self Contain', href: '/properties?type=rent&property=self-contain' },
          { label: 'Studios', href: '/properties?type=rent&property=studio' },
          { label: 'Duplexes', href: '/properties?type=rent&property=duplex' },
        ],
      },
      {
        title: 'Popular Locations',
        items: [
          { label: 'Lekki, Lagos', href: '/properties?type=rent&location=Lekki' },
          { label: 'Victoria Island', href: '/properties?type=rent&location=Victoria+Island' },
          { label: 'Yaba, Lagos', href: '/properties?type=rent&location=Yaba' },
          { label: 'Ikeja, Lagos', href: '/properties?type=rent&location=Ikeja' },
        ],
      },
    ],
  },
  {
    label: 'Short Let',
    href: '/properties?type=shortlet',
    children: [
      {
        title: 'By City',
        items: [
          { label: 'Lagos', href: '/properties?type=shortlet&location=Lagos' },
          { label: 'Abuja', href: '/properties?type=shortlet&location=Abuja' },
          { label: 'Port Harcourt', href: '/properties?type=shortlet&location=Port+Harcourt' },
        ],
      },
    ],
  },
  {
    label: 'Agents',
    href: '/agents',
  },
  {
    label: 'AI Search',
    href: '/search',
    icon: 'sparkles',
  },
]
