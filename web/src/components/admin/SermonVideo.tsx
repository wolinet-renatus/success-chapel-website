'use client'

import { TextInput, useField } from '@payloadcms/ui'
import type { TextFieldClientComponent } from 'payload'
import { useState } from 'react'
import { youtubeVideoId } from '@/utilities/youtubeVideoId'

const SermonVideo: TextFieldClientComponent = ({ path, readOnly }) => {
  const { value, setValue, showError } = useField<string>({ path })
  const [draft, setDraft] = useState<string | null>(null)
  const id = value && youtubeVideoId(value)
  const link = id ? `https://www.youtube.com/watch?v=${id}` : ''

  return (
    <div className="scc-sermon-video">
      <TextInput
        hasMany={false}
        path={path}
        label="YouTube Video ID"
        value={value ?? ''}
        required
        readOnly={readOnly}
        showError={showError}
        onChange={(event) => {
          setDraft(null)
          const input = event.target.value.trim()
          setValue(youtubeVideoId(input) || input)
        }}
      />
      <TextInput
        hasMany={false}
        path="youtubeVideoUrl"
        label="YouTube Video Link"
        placeholder="https://www.youtube.com/watch?v=…"
        value={draft ?? link}
        description={draft && !id ? 'Enter a valid YouTube video link.' : 'Paste a link to fill the ID automatically.'}
        readOnly={readOnly}
        onChange={(event) => {
          const input = event.target.value.trim()
          setDraft(input)
          setValue(youtubeVideoId(input) ?? '')
        }}
      />
    </div>
  )
}

export default SermonVideo
