import type { GlobalConfig } from 'payload'

import { anyone } from '../access/anyone'
import { isEditorOrAdmin } from '../access/roles'

export const BibleInstitute: GlobalConfig = {
  slug: 'bible-institute',
  label: 'Bible Institute (SBI)',
  admin: {
    group: 'Church Content',
    description:
      'Manage Success Bible Institute (SBI): programmes, courses, physical & online study modes, tuition-free policy, admissions steps, and downloadable forms.',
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
          label: 'Overview & Tuition',
          description: 'Public identity, intro copy, tuition-free policy, and doctrinal statement.',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'instituteName',
                  type: 'text',
                  required: true,
                  localized: true,
                  defaultValue: 'Success Bible Institute',
                  admin: { width: '70%' },
                },
                {
                  name: 'shortCode',
                  type: 'text',
                  defaultValue: 'SBI',
                  admin: { width: '30%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'heroEyebrow',
                  type: 'text',
                  localized: true,
                  admin: { width: '40%' },
                },
                {
                  name: 'heroHeading',
                  type: 'text',
                  localized: true,
                  admin: { width: '60%' },
                },
              ],
            },
            {
              name: 'introText',
              type: 'textarea',
              localized: true,
              label: 'Page Introduction',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'tuitionHeading',
                  type: 'text',
                  localized: true,
                  admin: { width: '40%' },
                },
                {
                  name: 'doctrinalHeading',
                  type: 'text',
                  localized: true,
                  admin: { width: '60%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'tuitionBody',
                  type: 'textarea',
                  localized: true,
                  label: 'Tuition & Student Responsibilities',
                  admin: { width: '50%' },
                },
                {
                  name: 'doctrinalBody',
                  type: 'textarea',
                  localized: true,
                  label: 'Statement of Faith of the School',
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          label: 'Programmes',
          description: 'Certificate & Diploma programmes, course codes, assessment & core texts.',
          fields: [
            {
              name: 'programmes',
              type: 'array',
              label: 'Academic Programmes',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'programmeCode',
                      type: 'text',
                      required: true,
                      admin: { width: '25%', placeholder: 'e.g. CERT / DIP' },
                    },
                    {
                      name: 'title',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'duration',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '25%', placeholder: 'e.g. 1 Year' },
                    },
                  ],
                },
                {
                  name: 'targetAudience',
                  type: 'textarea',
                  localized: true,
                  label: 'Overview & Target Audience',
                },
                {
                  name: 'curriculumGroups',
                  type: 'array',
                  label: 'Curriculum Structure / Years',
                  fields: [
                    {
                      name: 'groupTitle',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { placeholder: 'e.g. Core Courses / Year 1 / Year 2' },
                    },
                    {
                      name: 'courses',
                      type: 'array',
                      label: 'Courses',
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'code',
                              type: 'text',
                              required: true,
                              admin: { width: '22%', placeholder: 'e.g. C101' },
                            },
                            {
                              name: 'title',
                              type: 'text',
                              required: true,
                              localized: true,
                              admin: { width: '78%' },
                            },
                          ],
                        },
                        {
                          name: 'summary',
                          type: 'textarea',
                          localized: true,
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: 'assessmentHeading',
              type: 'text',
              localized: true,
              label: 'Assessment & Core Texts Heading',
            },
            {
              name: 'assessmentBody',
              type: 'textarea',
              localized: true,
              label: 'Assessment & Core Texts Details',
            },
          ],
        },
        {
          label: 'Study Modes',
          description: 'Physical (Manual) and Online delivery models.',
          fields: [
            {
              name: 'modesHeading',
              type: 'text',
              localized: true,
            },
            {
              name: 'modesIntro',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'studyModes',
              type: 'array',
              label: 'Two Ways to Study',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'modeKey',
                      type: 'text',
                      required: true,
                      admin: { width: '25%', placeholder: 'physical or online' },
                    },
                    {
                      name: 'title',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '45%' },
                    },
                    {
                      name: 'tag',
                      type: 'text',
                      localized: true,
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
            {
              name: 'cohortNote',
              type: 'textarea',
              localized: true,
              label: 'Cohort & Registration Planning Note',
            },
          ],
        },
        {
          label: 'Admissions & Downloads',
          description: 'Application steps, SBI-letterhead PDF forms, and Registrar contact.',
          fields: [
            {
              name: 'applyHeading',
              type: 'text',
              localized: true,
            },
            {
              name: 'applicationSteps',
              type: 'array',
              label: 'How to Apply Steps',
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
              name: 'documentsHeading',
              type: 'text',
              localized: true,
            },
            {
              name: 'documentsNote',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'documents',
              type: 'array',
              label: 'Admissions Forms & Letters (PDF)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'title',
                      type: 'text',
                      required: true,
                      localized: true,
                      admin: { width: '60%' },
                    },
                    {
                      name: 'language',
                      type: 'text',
                      localized: true,
                      admin: { width: '40%', placeholder: 'English / Kiswahili' },
                    },
                  ],
                },
                {
                  name: 'description',
                  type: 'textarea',
                  localized: true,
                },
                {
                  name: 'file',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Attach Re-Issued SBI PDF (Optional until uploaded)',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'registrarPhone',
                  type: 'text',
                  admin: { width: '33%' },
                },
                {
                  name: 'registrarWhatsappUrl',
                  type: 'text',
                  admin: { width: '33%' },
                },
                {
                  name: 'registrarEmail',
                  type: 'email',
                  admin: { width: '34%' },
                },
              ],
            },
            {
              name: 'studyCentreLocation',
              type: 'text',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
}
