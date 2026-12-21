import type { GlobalConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isEditorOrAdmin } from '../access/roles'

export const RadioSettings: GlobalConfig = {
  slug: 'radio-settings',
  admin: {
    group: 'Church Settings',
  },
  access: {
    read: anyone,
    update: isEditorOrAdmin,
  },
  fields: [
    {
      name: 'stationName',
      type: 'text',
      required: true,
      defaultValue: 'Success Online Radio',
    },
    {
      name: 'streamUrl',
      type: 'text',
      label: 'Direct HTTPS Audio Stream URL',
      admin: {
        description:
          'Direct Icecast/Shoutcast/Zeno HTTPS stream URL used by the persistent audio player.',
      },
    },
    {
      name: 'onlineRadioBoxUrl',
      type: 'text',
      defaultValue: 'https://onlineradiobox.com/tz/success/',
      label: 'OnlineRadioBox Station Page',
    },
    {
      name: 'isLive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show "Listen Live" Persistent Player',
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
      defaultValue: '24/7 Gospel Radio of Success of Christ Ministries',
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: 'Radio Page Introduction',
    },
    {
      name: 'programSchedule',
      type: 'array',
      fields: [
        {
          name: 'day',
          type: 'text',
          required: true,
          admin: { placeholder: 'e.g. Mon - Fri' },
        },
        {
          name: 'timeRange',
          type: 'text',
          required: true,
          admin: { placeholder: 'e.g. 06:00 AM - 09:00 AM EAT' },
        },
        {
          name: 'programName',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'host',
          type: 'text',
        },
      ],
    },
    {
      name: 'androidAppUrl',
      type: 'text',
    },
    {
      name: 'iosAppUrl',
      type: 'text',
    },
  ],
}
