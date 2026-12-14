import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin, isStaff } from '../access/roles'

export const Sermons: CollectionConfig = {
  slug: 'sermons',
  admin: {
    group: 'Media & Ministry',
    useAsTitle: 'title',
    defaultColumns: ['title', 'speaker', 'preachedDate', 'featured'],
  },
  access: {
    read: anyone,
    create: isStaff,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'youtubeVideoId',
      type: 'text',
      required: true,
      unique: true,
      label: 'YouTube Video ID',
      admin: {
        components: { Field: '@/components/admin/SermonVideo' },
      },
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-zA-Z0-9_-]{11}$/.test(value)) ||
        'Enter an 11-character YouTube ID or paste a video link.',
    },
    {
      name: 'thumbnailBanner',
      label: 'Thumbnail Banner Image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { like: 'image/' } },
      admin: {
        description: 'Choose a 16:9 image, or leave blank to use the YouTube thumbnail.',
      },
    },
    {
      name: 'speaker',
      type: 'text',
      required: true,
      defaultValue: 'Rev. Dr. Sako Mayrick',
    },
    {
      name: 'preachedDate',
      type: 'date',
      required: true,
      index: true,
    },
    {
      name: 'scriptureReference',
      type: 'text',
      admin: { placeholder: 'e.g. Luke 9:23' },
    },
    {
      name: 'topics',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Faith', value: 'faith' },
        { label: 'Prayer', value: 'prayer' },
        { label: 'Family', value: 'family' },
        { label: 'Healing', value: 'healing' },
        { label: 'Prosperity & Stewardship', value: 'stewardship' },
        { label: 'Worship', value: 'worship' },
        { label: 'Leadership', value: 'leadership' },
      ],
    },
    {
      name: 'series',
      type: 'text',
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'bilingual',
      options: [
        { label: 'English', value: 'en' },
        { label: 'Kiswahili', value: 'sw' },
        { label: 'Bilingual (EN / SW)', value: 'bilingual' },
      ],
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'notesPdf',
      type: 'upload',
      relationTo: 'media',
      label: 'Downloadable Sermon Notes (PDF)',
    },
    {
      name: 'audioUrl',
      type: 'text',
      label: 'Audio / Podcast Stream URL',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
