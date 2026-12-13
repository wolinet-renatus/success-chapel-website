import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isAdmin, isEditorOrAdmin } from '../access/roles'
import { autoSlug } from '../hooks/autoSlug'

export const ChurchBranches: CollectionConfig = {
  slug: 'church-branches',
  admin: {
    group: 'Church Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'city', 'status', 'campusPastor', 'updatedAt'],
    description: 'Manage Dodoma Headquarters, Dar es Salaam Branch, and planned 2027 campuses.',
  },
  access: {
    read: anyone,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isAdmin,
  },
  fields: [
    // Sidebar Metadata
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      options: [
        { label: 'Headquarters', value: 'headquarters' },
        { label: 'Active Branch', value: 'active' },
        { label: 'Planned (2027 Expansion)', value: 'planned' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Controls how this campus appears on the Visit & Branches section.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: {
        beforeValidate: [autoSlug('name')],
      },
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from Branch Name if left blank.',
      },
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Campus Photo',
      admin: {
        position: 'sidebar',
        description: 'Displayed on the Homepage Campuses card (16:9 landscape recommended).',
      },
    },

    // Main Tabbed Form
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Branch Profile',
          description: 'Core campus name, city, physical address, and pastoral leadership.',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                  localized: true,
                  label: 'Branch / Campus Name',
                  admin: {
                    width: '60%',
                    placeholder: 'e.g. Dodoma Headquarters (Nzinje Zuzu)',
                  },
                },
                {
                  name: 'city',
                  type: 'text',
                  required: true,
                  label: 'City / Region',
                  admin: {
                    width: '40%',
                    placeholder: 'e.g. Dodoma',
                  },
                },
              ],
            },
            {
              name: 'address',
              type: 'textarea',
              required: true,
              localized: true,
              label: 'Physical Address & Directions',
              admin: {
                placeholder: 'e.g. Nzinje Zuzu, Dodoma, Tanzania',
              },
            },
            {
              name: 'campusPastor',
              type: 'text',
              label: 'Campus / Branch Pastor',
              admin: {
                placeholder: 'e.g. Rev. Dr. Sako Mayrick',
              },
            },
          ],
        },
        {
          label: 'Service Times',
          description: 'Weekly worship schedule shown to first-time visitors.',
          fields: [
            {
              name: 'serviceTimes',
              type: 'array',
              label: 'Weekly Services',
              labels: {
                singular: 'Service Time',
                plural: 'Service Times',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'day',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Sunday', value: 'sunday' },
                        { label: 'Wednesday', value: 'wednesday' },
                        { label: 'Friday', value: 'friday' },
                        { label: 'Other', value: 'other' },
                      ],
                      admin: { width: '35%' },
                    },
                    {
                      name: 'time',
                      type: 'text',
                      required: true,
                      label: 'Time (EAT)',
                      admin: {
                        width: '65%',
                        placeholder: 'e.g. 08:30 AM - 12:00 PM',
                      },
                    },
                  ],
                },
                {
                  name: 'label',
                  type: 'text',
                  localized: true,
                  label: 'Service Name / Description',
                  admin: { placeholder: 'e.g. Sunday Celebration Service' },
                },
              ],
            },
          ],
        },
        {
          label: 'Contacts & Maps',
          description: 'Phone, WhatsApp, email, and Google Maps links for directions.',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'phone',
                  type: 'text',
                  label: 'Office Phone',
                  admin: { width: '50%', placeholder: '+255 7XX XXX XXX' },
                },
                {
                  name: 'whatsapp',
                  type: 'text',
                  label: 'WhatsApp Number',
                  admin: { width: '50%', placeholder: '+255 7XX XXX XXX' },
                },
              ],
            },
            {
              name: 'email',
              type: 'email',
              label: 'Branch Email',
              admin: { placeholder: 'dodoma@successchapel.or.tz' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'googleMapsUrl',
                  type: 'text',
                  label: 'Google Maps Link',
                  admin: {
                    width: '50%',
                    placeholder: 'https://maps.google.com/?q=...',
                  },
                },
                {
                  name: 'googleMapsEmbedUrl',
                  type: 'text',
                  label: 'Google Maps Embed URL',
                  admin: {
                    width: '50%',
                    placeholder: 'https://www.google.com/maps/embed?pb=...',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
