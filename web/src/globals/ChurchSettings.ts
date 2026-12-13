import type { GlobalConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isEditorOrAdmin } from '../access/roles'

export const ChurchSettings: GlobalConfig = {
  slug: 'church-settings',
  admin: {
    group: 'Church Settings',
  },
  access: {
    read: anyone,
    update: isEditorOrAdmin,
  },
  fields: [
    {
      name: 'churchName',
      type: 'text',
      required: true,
      defaultValue: 'Success of Christ Church (Success Chapel)',
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
      defaultValue: '"All things are possible by faith" — Luke 9:23',
    },
    {
      name: 'pastorWelcome',
      type: 'group',
      label: "Senior Pastor's Welcome (Homepage)",
      fields: [
        {
          name: 'pastorName',
          type: 'text',
          defaultValue: 'Rev. Dr. Sako Mayrick',
        },
        {
          name: 'greetingHeading',
          type: 'text',
          localized: true,
          defaultValue: 'Welcome Home to Success Chapel',
        },
        {
          name: 'greetingText',
          type: 'richText',
          localized: true,
        },
        {
          name: 'welcomeVideoUrl',
          type: 'text',
          label: 'Welcome Video URL (YouTube or MP4)',
        },
        {
          name: 'pastorPhoto',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'livestream',
      type: 'group',
      label: 'YouTube & Livestream',
      fields: [
        {
          name: 'youtubeChannelUrl',
          type: 'text',
          defaultValue: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
        },
        {
          name: 'youtubeChannelId',
          type: 'text',
          admin: {
            description: 'Used for zero-quota RSS sermon sync and livestream detection.',
          },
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
    {
      name: 'bankTransferDetails',
      type: 'group',
      label: 'Bank Transfer Fallback (Giving Page)',
      fields: [
        { name: 'bankName', type: 'text' },
        { name: 'accountName', type: 'text', defaultValue: 'Success of Christ Church' },
        { name: 'accountNumber', type: 'text' },
        { name: 'swiftCode', type: 'text' },
        { name: 'branchName', type: 'text' },
      ],
    },
    {
      name: 'socialLinks',
      type: 'group',
      fields: [
        { name: 'facebook', type: 'text' },
        { name: 'instagram', type: 'text' },
        { name: 'youtube', type: 'text', defaultValue: 'https://www.youtube.com/@rev.dr.sakomayrick4464' },
        { name: 'whatsapp', type: 'text' },
        { name: 'tiktok', type: 'text' },
      ],
    },
    {
      name: 'primaryContact',
      type: 'group',
      fields: [
        { name: 'phone', type: 'text' },
        { name: 'whatsappNumber', type: 'text' },
        { name: 'email', type: 'email' },
        { name: 'address', type: 'textarea', defaultValue: 'Nzinje Zuzu, Dodoma, Tanzania' },
      ],
    },
  ],
}
