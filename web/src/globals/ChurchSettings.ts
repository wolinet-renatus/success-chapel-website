import type { GlobalConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isEditorOrAdmin } from '../access/roles'

export const ChurchSettings: GlobalConfig = {
  slug: 'church-settings',
  admin: {
    group: 'Church Settings',
    description:
      'Central sitewide configuration for Success Chapel: identity, About/Vision/Mission, Pillars & Statement of Faith, Pastor Welcome, Giving Projects, and Contacts.',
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
          description: 'Church name, scripture tagline, About Us story, Vision, and Mission.',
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
                  name: 'registrationInfo',
                  type: 'text',
                  localized: true,
                  defaultValue: 'Registered under CAP. 337 (Reg. No. 22292) · Member of CPCT',
                  admin: { width: '50%' },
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
              label: 'About Us & Governance',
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
              name: 'communityOverview',
              type: 'textarea',
              localized: true,
              label: 'Community, Prayer & Care Overview',
            },
          ],
        },
        {
          label: 'Faith & Legal Status',
          description: '12 Pillars of Faith, Statement of Faith, and Legal Aims & Objectives.',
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
          description: 'Homepage welcome greeting and prepared video from Rev. Dr. Sako Mayrick.',
          fields: [
            {
              name: 'pastorWelcome',
              type: 'group',
              label: "Senior Pastor's Welcome (Homepage)",
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'pastorName',
                      type: 'text',
                      defaultValue: 'Rev. Dr. Sako Mayrick',
                      admin: { width: '45%' },
                    },
                    {
                      name: 'greetingHeading',
                      type: 'text',
                      localized: true,
                      defaultValue: 'Welcome Home to Success Chapel',
                      admin: { width: '55%' },
                    },
                  ],
                },
                {
                  name: 'greetingSummary',
                  type: 'textarea',
                  localized: true,
                  label: 'Short Written Greeting (Homepage)',
                },
                {
                  name: 'greetingText',
                  type: 'richText',
                  localized: true,
                  label: 'Extended Welcome Message (Optional)',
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
          description: 'Special giving projects, bank transfer details, social links, and office contacts.',
          fields: [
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
              label: 'Bank Transfer Fallback (Giving Page)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'bankName', type: 'text', admin: { width: '50%' } },
                    {
                      name: 'accountName',
                      type: 'text',
                      defaultValue: 'Success of Christ Church',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'accountNumber', type: 'text', admin: { width: '40%' } },
                    { name: 'swiftCode', type: 'text', admin: { width: '30%' } },
                    { name: 'branchName', type: 'text', admin: { width: '30%' } },
                  ],
                },
              ],
            },
            {
              name: 'primaryContact',
              type: 'group',
              label: 'Church Office Contacts',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'phone', type: 'text', admin: { width: '33%' } },
                    { name: 'whatsappNumber', type: 'text', admin: { width: '33%' } },
                    { name: 'email', type: 'email', admin: { width: '34%' } },
                  ],
                },
                {
                  name: 'address',
                  type: 'textarea',
                  defaultValue: 'Nzinje Zuzu, Dodoma, Tanzania',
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
