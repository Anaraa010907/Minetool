import { useEffect, useState } from 'react'
import { getToolPhoto } from './toolPhotos'

/**
 * IndexedDB-д хадгалсан зургуудыг (багаж, гэмтлийн зураг) object URL болгон ачаална.
 * version өөрчлөгдөхөд (зураг солих үед) дахин ачаална.
 */
export function usePhotoUrls(keys: string[], version = 0, size: 'thumbnail' | 'original' = 'thumbnail') {
  const [urls, setUrls] = useState<Record<string, string>>({})
  const joined = keys.join('|')

  useEffect(() => {
    let cancelled = false
    const created: string[] = []
    const list = joined ? joined.split('|') : []
    void Promise.all(list.map(async key => {
      try {
        const blob = await getToolPhoto(key, size)
        if (!blob) return null
        const url = URL.createObjectURL(blob)
        created.push(url)
        return [key, url] as const
      } catch {
        return null
      }
    })).then(entries => {
      if (cancelled) { created.forEach(url => URL.revokeObjectURL(url)); return }
      setUrls(Object.fromEntries(entries.filter((entry): entry is readonly [string, string] => entry !== null)))
    })
    return () => {
      cancelled = true
      created.forEach(url => URL.revokeObjectURL(url))
    }
  }, [joined, version, size])

  return urls
}

export const repairPhotoKey = (repairId: number) => `repair-${repairId}`
