import type { GlobalConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isEditorOrAdmin } from '../access/roles'

export const ChurchSettings: GlobalConfig = {
  slug: 'church-settings',
  admin: {
    group: 'Church Settings',
    description:
      'Central sitewide configuration for Success Chapel: identity, Homepage copy, Pastor Welcome, About/Values/Faith, Visit & Sermons intros, Message-Based Giving, and Contacts.',
  },
  access: {
    read: anyone,
    update: isEditorOrAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identity & About',
          description:
            'Church name, ministry arm, founding story, Vision, Mission, Core Values, and Governance.',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'churchName',
                  type: 'text',
                  required: true,
                  defaultValue: 'Success of Christ Church (Success Chapel)',
                  admin: { width: '50%' },
                },
                {
                  name: 'ministryArmName',
                  type: 'text',
                  defaultValue: 'Success of Christ Ministries',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'registrationInfo',
                  type: 'text',
                  localized: true,
                  defaultValue:
                    'Registered under CAP. 337 of the Laws of Tanzania (Reg. No. 22292) · Member of CPCT',
                  admin: { width: '60%' },
                },
                {
                  name: 'postalAddress',
                  type: 'text',
                  defaultValue: 'P.O. Box 2743, Dodoma, Tanzania',
                  admin: { width: '40%' },
                },
              ],
            },
            {
              name: 'tagline',
              type: 'text',
              localized: true,
              defaultValue: '"All things are possible by faith" — Luke 9:23',
            },
            {
              name: 'aboutStory',
              type: 'textarea',
              localized: true,
              label: 'Our Story (About Page)',
            },
            {
              name: 'foundersStoryHeading',
              type: 'text',
              localized: true,
              label: "Founder's Story Heading",
            },
            {
              name: 'foundersStoryBody',
              type: 'textarea',
              localized: true,
              label: "Founder's Story Statement",
            },
            {
              name: 'foundersStoryAttribution',
              type: 'text',
              localized: true,
              label: "Founder's Story Attribution",
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'visionText',
                  type: 'textarea',
                  localized: true,
                  label: 'Vision of the Church',
                  admin: { width: '50%' },
                },
                {
                  name: 'missionText',
                  type: 'textarea',
                  localized: true,
                  label: 'Mission of the Church',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'coreValues',
              type: 'array',
              label: 'Core Values',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  localized: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  required: true,
                  localized: true,
                },
              ],
            },
            {
              name: 'governanceHeading',
              type: 'text',
              localized: true,
              label: 'Leadership & Governance Heading',
            },
            {
              name: 'governanceBody',
              type: 'textarea',
              localized: true,
              label: 'Leadership & Governance Summary',
            },
            {
              name: 'communityOverview',
              type: 'textarea',
              localized: true,
              label: 'Community, Prayer & Care Overview',
            },
          ],
        },
        {
          label: 'Faith & Legal Status',
          description: 'Statement of Faith, 12 Pillars of Faith, and Legal Aims & Objectives.',
          fields: [
            {
              name: 'pillarsOfFaith',
              type: 'array',
              label: 'Our Pillars of Faith',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'title',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'scripture',
                      type: 'text',
                      required: true,
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'statementOfFaith',
              type: 'array',
              label: 'Statement of Faith Articles',
              fields: [
                {
                  name: 'heading',
                  type: 'text',
                  required: true,
                  localized: true,
                },
                {
                  name: 'body',
                  type: 'textarea',
                  required: true,
                  localized: true,
                },
              ],
            },
            {
              name: 'legalStatusSummary',
              type: 'textarea',
              localized: true,
              label: 'Legal Status Declaration',
            },
            {
              name: 'ministryObjectives',
              type: 'array',
              label: 'Aims & Objectives of the Ministry',
              fields: [
                {
                  name: 'objective',
                  type: 'textarea',
                  required: true,
                  localized: true,
                },
              ],
            },
          ],
        },
        {
          label: "Pastor's Welcome",
          description:
            'Official verbatim welcome statement, homepage excerpt, portrait, bio, and welcome video.',
          fields: [
            {
              name: 'pastorWelcome',
              type: 'group',
              label: "Senior Pastor's Welcome",
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'pastorName',
                      type: 'text',
                      defaultValue: 'Rev. Dr. Sako Mayrick',
                      admin: { width: '40%' },
                    },
                    {
                      name: 'pastorTitle',
                      type: 'text',
                      localized: true,
                      defaultValue:
                        'General Overseer & Senior Pastor, Success of Christ Ministries (Success Chapel)',
                      admin: { width: '60%' },
                    },
                  ],
                },
                {
                  name: 'greetingHeading',
                  type: 'text',
                  localized: true,
                  defaultValue: 'Welcome Home to Success of Christ Ministries',
                },
                {
                  name: 'greetingSummary',
                  type: 'textarea',
                  localized: true,
                  label: 'Homepage Welcome Excerpt (Zone 3)',
                },
                {
                  name: 'fullWelcomeStatement',
                  type: 'textarea',
                  localized: true,
                  label: 'Full Approved Welcome Statement (Publish Verbatim)',
                },
                {
                  name: 'signOffLine',
                  type: 'text',
                  localized: true,
                  defaultValue: 'With love and blessings in His service,',
                },
                {
                  name: 'pastorBio',
                  type: 'textarea',
                  localized: true,
                  label: 'Senior Pastor Short Bio (About Page)',
                },
                {
                  name: 'greetingText',
                  type: 'richText',
                  localized: true,
                  label: 'Extended Welcome Message (Optional Rich Text)',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'welcomeVideoUrl',
                      type: 'text',
                      label: 'Welcome Video URL (YouTube or MP4)',
                      admin: { width: '55%' },
                    },
                    {
                      name: 'pastorPhoto',
                      type: 'upload',
                      relationTo: 'media',
                      admin: { width: '45%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Homepage & Page Copy',
          description:
            'Dynamic CMS copy for Hero Slides, Media Band, Next-Steps Tiles, Visit, Sermons, Ministries, and Connect sections.',
          fields: [
            {
              name: 'heroSlides',
              type: 'array',
              label: 'Homepage Hero Slides',
              fields: [
                {
                  name: 'badge',
                  type: 'text',
                  required: true,
                  localized: true,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'title',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'highlight',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  name: 'subtitle',
                  type: 'textarea',
                  required: true,
                  localized: true,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'image',
                      type: 'upload',
                      relationTo: 'media',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'fallbackImagePath',
                      type: 'text',
                      admin: {
                        width: '50%',
                        placeholder: '/images/church/hero-worship.jpg',
                      },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'video',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Background Video (MP4, optional)',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'fallbackVideoPath',
                      type: 'text',
                      label: 'Fallback Video Path (e.g. /api/media/file/hero-welcome.mp4)',
                      admin: {
                        width: '50%',
                        placeholder: '/api/media/file/hero-welcome.mp4',
                      },
                    },
                  ],
                },
              ],
            },
            {
              name: 'mediaBand',
              type: 'group',
              label: 'Homepage Media Band (Zone 4)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'eyebrow', type: 'text', localized: true, admin: { width: '40%' } },
                    { name: 'heading', type: 'text', localized: true, admin: { width: '60%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'sermonCardIntro',
                      type: 'textarea',
                      localized: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'radioCardIntro',
                      type: 'textarea',
                      localized: true,
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'nextSteps',
              type: 'group',
              label: 'Homepage Next-Steps Tiles (Zone 6)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'eyebrow', type: 'text', localized: true, admin: { width: '40%' } },
                    { name: 'heading', type: 'text', localized: true, admin: { width: '60%' } },
                  ],
                },
                {
                  name: 'tiles',
                  type: 'array',
                  label: 'Next-Steps Cards',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'title',
                          type: 'text',
                          required: true,
                          localized: true,
                          admin: { width: '40%' },
                        },
                        {
                          name: 'ctaLabel',
                          type: 'text',
                          required: true,
                          localized: true,
                          admin: { width: '30%' },
                        },
                        {
                          name: 'href',
                          type: 'text',
                          required: true,
                          admin: { width: '30%' },
                        },
                      ],
                    },
                    {
                      name: 'description',
                      type: 'textarea',
                      required: true,
                      localized: true,
                    },
                  ],
                },
              ],
            },
            {
              name: 'visitPage',
              type: 'group',
              label: 'Plan Your Visit Page Copy',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'heroHeading', type: 'text', localized: true, admin: { width: '45%' } },
                    {
                      name: 'whatToExpectHeading',
                      type: 'text',
                      localized: true,
                      admin: { width: '55%' },
                    },
                  ],
                },
                {
                  name: 'heroSubtitle',
                  type: 'textarea',
                  localized: true,
                },
                {
                  name: 'whatToExpectBody',
                  type: 'textarea',
                  localized: true,
                  label: 'What to Expect (First-Visit Copy)',
                },
                {
                  name: 'expansionHeading',
                  type: 'text',
                  localized: true,
                },
                {
                  name: 'expansionBody',
                  type: 'textarea',
                  localized: true,
                },
              ],
            },
            {
              name: 'sermonsPage',
              type: 'group',
              label: 'Sermons / Watch Page Intro & Amazon Books',
              fields: [
                { name: 'heroHeading', type: 'text', localized: true },
                { name: 'heroDescription', type: 'textarea', localized: true },
                {
                  name: 'amazonBooksUrl',
                  type: 'text',
                  label: "Senior Pastor's Amazon Books URL",
                  defaultValue:
                    'https://www.amazon.com/s?k=Sako+Mayrick&i=stripbooks-intl-ship&crid=7UON78VAPRH3&sprefix=sako+mayrick%2Cstripbooks-intl-ship%2C699&ref=nb_sb_noss_1',
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'amazonBooksHeading',
                      type: 'text',
                      localized: true,
                      label: 'Amazon Books Heading',
                      defaultValue: 'Books by Rev. Dr. Sako Mayrick',
                      admin: { width: '55%' },
                    },
                    {
                      name: 'amazonBooksCtaLabel',
                      type: 'text',
                      localized: true,
                      label: 'Amazon Books Button Label',
                      defaultValue: 'View Books on Amazon',
                      admin: { width: '45%' },
                    },
                  ],
                },
                {
                  name: 'amazonBooksDescription',
                  type: 'textarea',
                  localized: true,
                  label: 'Amazon Books Description',
                  defaultValue:
                    'Explore published Christian teachings and spiritual growth books by Senior Pastor Rev. Dr. Sako Mayrick, available worldwide on Amazon.',
                },
              ],
            },
            {
              name: 'ministriesPage',
              type: 'group',
              label: 'Ministries Page Intro',
              fields: [
                { name: 'heroHeading', type: 'text', localized: true },
                { name: 'heroDescription', type: 'textarea', localized: true },
              ],
            },
            {
              name: 'connectSection',
              type: 'group',
              label: 'Homepage Connection Card & Prayer Section',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'eyebrow', type: 'text', localized: true, admin: { width: '40%' } },
                    { name: 'heading', type: 'text', localized: true, admin: { width: '60%' } },
                  ],
                },
                { name: 'description', type: 'textarea', localized: true },
              ],
            },
          ],
        },
        {
          label: 'YouTube & Livestream',
          description: 'Channel URL, RSS Channel ID, and live-service homepage banner control.',
          fields: [
            {
              name: 'livestream',
              type: 'group',
              label: 'YouTube & Livestream',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'youtubeChannelUrl',
                      type: 'text',
                      defaultValue: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
                      admin: { width: '55%' },
                    },
                    {
                      name: 'youtubeChannelId',
                      type: 'text',
                      defaultValue: 'UCBPJ7RSGNF3pYoPXw09CcRw',
                      admin: {
                        width: '45%',
                        description: 'Used for zero-quota RSS sermon sync.',
                      },
                    },
                  ],
                },
                {
                  name: 'isLiveNow',
                  type: 'checkbox',
                  defaultValue: false,
                  label: 'Force "We Are LIVE — Watch Now" Homepage Banner',
                },
                {
                  name: 'liveStreamUrl',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'Giving & Contacts',
          description:
            'Message-based giving configuration, bank account details, projects, social links, and authorized contacts.',
          fields: [
            {
              name: 'givingConfig',
              type: 'group',
              label: 'Giving Flow & Page Copy',
              fields: [
                {
                  name: 'givingMode',
                  type: 'select',
                  required: true,
                  defaultValue: 'message_based',
                  label: 'Active Giving Mode',
                  options: [
                    { label: 'Message-Based & Bank Transfer (Launch)', value: 'message_based' },
                    { label: 'Online Payment Gateway (Phase 2)', value: 'gateway_enabled' },
                  ],
                  admin: {
                    description:
                      'Controls whether /give shows message-based guidance + bank transfer (launch) or Phase-2 mobile money/card gateway.',
                  },
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'heroHeading', type: 'text', localized: true, admin: { width: '50%' } },
                    {
                      name: 'whyWeGiveHeading',
                      type: 'text',
                      localized: true,
                      admin: { width: '50%' },
                    },
                  ],
                },
                { name: 'heroSubtitle', type: 'textarea', localized: true },
                { name: 'whyWeGiveBody', type: 'textarea', localized: true },
                {
                  name: 'waysToGive',
                  type: 'array',
                  label: 'Ways to Give',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'methodKey',
                          type: 'select',
                          required: true,
                          options: [
                            { label: 'Bank Transfer / Deposit', value: 'bank' },
                            { label: 'Send a Message / WhatsApp', value: 'message' },
                            { label: 'In Person at Service', value: 'in_person' },
                          ],
                          admin: { width: '35%' },
                        },
                        {
                          name: 'title',
                          type: 'text',
                          required: true,
                          localized: true,
                          admin: { width: '65%' },
                        },
                      ],
                    },
                    {
                      name: 'description',
                      type: 'textarea',
                      required: true,
                      localized: true,
                    },
                  ],
                },
                {
                  name: 'pastorTrainingHeading',
                  type: 'text',
                  localized: true,
                  label: 'Support the Training of a Pastor Heading',
                },
                {
                  name: 'pastorTrainingBody',
                  type: 'textarea',
                  localized: true,
                  label: 'Support the Training of a Pastor Narrative',
                },
                {
                  name: 'ownershipNote',
                  type: 'textarea',
                  localized: true,
                  label: 'Data Ownership & Security Disclosure',
                },
                {
                  name: 'phaseTwoNote',
                  type: 'textarea',
                  localized: true,
                  label: 'Phase-2 Gateway Notice (Optional)',
                },
              ],
            },
            {
              name: 'givingProjects',
              type: 'array',
              label: 'Featured Giving & Ministry Projects',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  localized: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  required: true,
                  localized: true,
                },
              ],
            },
            {
              name: 'bankTransferDetails',
              type: 'group',
              label: 'Official Bank Account (Giving Page)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'bankName',
                      type: 'text',
                      defaultValue: 'CRDB Bank Limited',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'accountName',
                      type: 'text',
                      defaultValue: 'Success of Christ Ministries',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'accountNumber',
                      type: 'text',
                      defaultValue: '015C784075900',
                      admin: { width: '40%' },
                    },
                    {
                      name: 'swiftCode',
                      type: 'text',
                      defaultValue: 'CORUTZTZ',
                      admin: { width: '30%' },
                    },
                    { name: 'branchName', type: 'text', admin: { width: '30%' } },
                  ],
                },
              ],
            },
            {
              name: 'primaryContact',
              type: 'group',
              label: 'Authorized Church Contacts (Only HQ & Dar es Salaam Numbers)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'phone',
                      type: 'text',
                      label: 'Dodoma HQ Phone',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'whatsappNumber',
                      type: 'text',
                      label: 'Dodoma HQ WhatsApp',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'email',
                      type: 'email',
                      label: 'HQ Email',
                      admin: { width: '34%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'darPhone',
                      type: 'text',
                      label: 'Dar es Salaam Branch Phone (Pastor Ayubu Machimo)',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'darEmail',
                      type: 'email',
                      label: 'Dar es Salaam Branch Email',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  name: 'address',
                  type: 'textarea',
                  defaultValue:
                    '41208 Zuzu (Zinje kwa Pinda, Kawawa Road), P.O. Box 2743, Dodoma, Tanzania',
                },
              ],
            },
            {
              name: 'socialLinks',
              type: 'group',
              label: 'Official Social Media Handles',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'facebook', type: 'text', admin: { width: '50%' } },
                    { name: 'instagram', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'youtube',
                      type: 'text',
                      defaultValue: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
                      admin: { width: '34%' },
                    },
                    { name: 'whatsapp', type: 'text', admin: { width: '33%' } },
                    { name: 'tiktok', type: 'text', admin: { width: '33%' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
