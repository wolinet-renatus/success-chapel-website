'use client'

import { useEffect } from 'react'

import { defaultTheme, themeLocalStorageKey } from '../ThemeSelector/types'

export const InitTheme = () => {
  useEffect(() => {
    const preference = window.localStorage.getItem(themeLocalStorageKey)
    const themeToSet =
      preference === 'light' || preference === 'dark' ? preference : defaultTheme

    document.documentElement.setAttribute('data-theme', themeToSet)
  }, [])

  return null
}
