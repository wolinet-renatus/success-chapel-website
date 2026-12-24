import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'

export const Books: CollectionConfig = {
  slug: 'books',
  labels: {
    singular: 'Book / eBook',
    plural: 'eBooks & Books',
  },
  admin: {
    group: 'Media & Ministry',
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'language', 'kindlePrice', 'paperbackPrice', 'sortOrder'],
    description:
      'Manage published Kindle eBooks, Paperbacks, and Hardcovers by Rev. Dr. Sako Mayrick linked to Amazon.',
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
          admin: { width: '65%' },
        },
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          admin: { width: '35%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'author',
          type: 'text',
          defaultValue: 'Rev. Dr. Sako Mayrick',
          admin: { width: '40%' },
        },
        {
          name: 'publicationDate',
          type: 'text',
          label: 'Publication Date',
          admin: { width: '30%', placeholder: 'Oct 1, 2026' },
        },
        {
          name: 'language',
          type: 'select',
          defaultValue: 'en',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Kiswahili', value: 'sw' },
          ],
          admin: { width: '30%' },
        },
      ],
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      label: 'Short Description / Synopsis',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'coverImage',
          type: 'upload',
          relationTo: 'media',
          admin: { width: '50%' },
        },
        {
          name: 'coverImageUrl',
          type: 'text',
          label: 'Cover Image Path / URL',
          admin: {
            width: '50%',
            placeholder: '/images/church/books/book-slug.jpg',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'kindlePrice',
          type: 'text',
          label: 'Kindle Price Label',
          admin: { width: '33%', placeholder: 'Free w/ Kindle+ · $20.00' },
        },
        {
          name: 'paperbackPrice',
          type: 'text',
          label: 'Paperback Price Label',
          admin: { width: '33%', placeholder: '$25.00' },
        },
        {
          name: 'hardcoverPrice',
          type: 'text',
          label: 'Hardcover Price Label',
          admin: { width: '34%', placeholder: '$13.76' },
        },
      ],
    },
    {
      name: 'kindleUrl',
      type: 'text',
      label: 'Amazon Kindle URL',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'paperbackUrl',
          type: 'text',
          label: 'Amazon Paperback URL',
          admin: { width: '50%' },
        },
        {
          name: 'hardcoverUrl',
          type: 'text',
          label: 'Amazon Hardcover URL',
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'asin',
          type: 'text',
          label: 'Amazon ASIN / ISBN',
          admin: { width: '35%' },
        },
        {
          name: 'sortOrder',
          type: 'number',
          defaultValue: 0,
          admin: { width: '30%' },
        },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
          admin: { width: '35%' },
        },
      ],
    },
  ],
}
