export type DashboardAccent = 'blue' | 'globe' | 'flame' | 'red' | 'gold'

export type DashboardIconName =
  | 'file-text'
  | 'newspaper'
  | 'image'
  | 'folder'
  | 'users'
  | 'arrow-left-right'
  | 'clipboard-list'
  | 'inbox'
  | 'search'
  | 'building'
  | 'calendar'
  | 'megaphone'
  | 'panel-top'
  | 'panel-bottom'
  | 'heart-handshake'
  | 'message-square-heart'
  | 'wallet'
  | 'video'
  | 'users-round'
  | 'settings'
  | 'radio'
  | 'graduation-cap'

export interface DashboardResourceItem {
  slug: string
  entityType: 'collection' | 'global'
  title: string
  description: string
  accent: DashboardAccent
  icon: DashboardIconName
}

export const DASHBOARD_SECTION_ORDER: Array<{
  key:
    | 'churchContent'
    | 'mediaMinistry'
    | 'communityGiving'
    | 'collections'
    | 'globals'
    | 'churchSettings'
  title: string
  columns: 2 | 3 | 4
  items: DashboardResourceItem[]
}> = [
  {
    key: 'churchContent',
    title: 'Church Content',
    columns: 3,
    items: [
      {
        slug: 'church-branches',
        entityType: 'collection',
        title: 'Church Branches',
        description: 'Dodoma HQ, Dar es Salaam & 2027 campuses',
        accent: 'blue',
        icon: 'building',
      },
      {
        slug: 'events',
        entityType: 'collection',
        title: 'Events Calendar',
        description: 'Upcoming services and calendar cards',
        accent: 'flame',
        icon: 'calendar',
      },
      {
        slug: 'events-gallery',
        entityType: 'collection',
        title: 'Events Gallery',
        description: 'Upload photos or choose from Media',
        accent: 'blue',
        icon: 'image',
      },
      {
        slug: 'announcements',
        entityType: 'collection',
        title: 'Announcements',
        description: 'Homepage notices and urgent alerts',
        accent: 'flame',
        icon: 'megaphone',
      },
      {
        slug: 'bible-institute',
        entityType: 'global',
        title: 'Bible Institute (SBI)',
        description: 'Programmes, study modes & admissions',
        accent: 'gold',
        icon: 'graduation-cap',
      },
    ],
  },
  {
    key: 'mediaMinistry',
    title: 'Media & Ministry',
    columns: 2,
    items: [
      {
        slug: 'sermons',
        entityType: 'collection',
        title: 'Sermons',
        description: 'YouTube teachings, scripture & PDF notes',
        accent: 'globe',
        icon: 'video',
      },
      {
        slug: 'books',
        entityType: 'collection',
        title: 'eBooks & Books',
        description: 'Amazon Kindle, paperback & hardcover titles',
        accent: 'gold',
        icon: 'file-text',
      },
      {
        slug: 'ministries',
        entityType: 'collection',
        title: 'Ministries',
        description: 'Adults, youth, children, women & men',
        accent: 'globe',
        icon: 'users-round',
      },
    ],
  },
  {
    key: 'communityGiving',
    title: 'Community & Giving',
    columns: 3,
    items: [
      {
        slug: 'prayer-requests',
        entityType: 'collection',
        title: 'Prayer Requests',
        description: 'Confidential visitor and member requests',
        accent: 'red',
        icon: 'heart-handshake',
      },
      {
        slug: 'testimonies',
        entityType: 'collection',
        title: 'Testimonies',
        description: 'Moderate and publish member stories',
        accent: 'globe',
        icon: 'message-square-heart',
      },
      {
        slug: 'giving-records',
        entityType: 'collection',
        title: 'Giving Records',
        description: 'Mobile money, card & bank reconciliation',
        accent: 'red',
        icon: 'wallet',
      },
    ],
  },
  {
    key: 'collections',
    title: 'Collections',
    columns: 4,
    items: [
      {
        slug: 'pages',
        entityType: 'collection',
        title: 'Pages',
        description: 'Static and landing pages',
        accent: 'blue',
        icon: 'file-text',
      },
      {
        slug: 'posts',
        entityType: 'collection',
        title: 'Posts',
        description: 'Articles and devotionals',
        accent: 'blue',
        icon: 'newspaper',
      },
      {
        slug: 'media',
        entityType: 'collection',
        title: 'Media',
        description: 'Photos, graphics and PDFs',
        accent: 'blue',
        icon: 'image',
      },
      {
        slug: 'categories',
        entityType: 'collection',
        title: 'Categories',
        description: 'Topics and taxonomy',
        accent: 'blue',
        icon: 'folder',
      },
      {
        slug: 'users',
        entityType: 'collection',
        title: 'Users',
        description: 'Admin, editor and author accounts',
        accent: 'blue',
        icon: 'users',
      },
      {
        slug: 'redirects',
        entityType: 'collection',
        title: 'Redirects',
        description: 'Legacy URL redirects',
        accent: 'blue',
        icon: 'arrow-left-right',
      },
      {
        slug: 'forms',
        entityType: 'collection',
        title: 'Forms',
        description: 'Custom forms and sign-ups',
        accent: 'blue',
        icon: 'clipboard-list',
      },
      {
        slug: 'form-submissions',
        entityType: 'collection',
        title: 'Form Submissions',
        description: 'Visitor form responses',
        accent: 'blue',
        icon: 'inbox',
      },
      {
        slug: 'search',
        entityType: 'collection',
        title: 'Search Results',
        description: 'Indexed search entries',
        accent: 'blue',
        icon: 'search',
      },
    ],
  },
  {
    key: 'globals',
    title: 'Globals',
    columns: 2,
    items: [
      {
        slug: 'header',
        entityType: 'global',
        title: 'Header',
        description: 'Global navigation configuration',
        accent: 'gold',
        icon: 'panel-top',
      },
      {
        slug: 'footer',
        entityType: 'global',
        title: 'Footer',
        description: 'Global footer links and details',
        accent: 'gold',
        icon: 'panel-bottom',
      },
    ],
  },
  {
    key: 'churchSettings',
    title: 'Church Settings',
    columns: 2,
    items: [
      {
        slug: 'church-settings',
        entityType: 'global',
        title: 'Church Settings',
        description: 'Pastor welcome, livestream & bank details',
        accent: 'blue',
        icon: 'settings',
      },
      {
        slug: 'radio-settings',
        entityType: 'global',
        title: 'Radio Settings',
        description: 'Success Online Radio stream & schedule',
        accent: 'globe',
        icon: 'radio',
      },
    ],
  },
]
