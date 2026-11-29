import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Camera, Image as ImageIcon, Trash2 } from 'lucide-react'

const maxPhotoBytes = 5 * 1024 * 1024

/** Зургийн хэмжээ, төрлийг шалгана. Алдаагүй бол null буцаана. */
export async function checkPhoto(file: File): Promise<string | null> {
  if (file.size > maxPhotoBytes) return 'Зургийн хэмжээ 5 МБ-аас их байна. Жижиг зураг сонгоно уу.'
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type.toLowerCase())) return 'Зөвхөн JPEG, PNG эсвэл WebP зураг сонгоно уу.'
  try {
    const bitmap = await createImageBitmap(file)
    bitmap.close()
  } catch {
    return 'Зургийн файл уншигдахгүй байна. Өөр зураг сонгоно уу.'
  }
  return null
}

/** Камераар эсвэл файлаас нэг зураг сонгох. */
export function PhotoButtons({ onPick, label = 'Зураг авах', compact = false }: { onPick: (file: File) => void; label?: string; compact?: boolean }) {
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)
  const take = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (file) onPick(file)
  }
  return (
    <span className="photo-buttons">
      <input ref={cameraRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={take} tabIndex={-1} aria-hidden="true" />
      <input ref={galleryRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" onChange={take} tabIndex={-1} aria-hidden="true" />
      <button type="button" className={`btn ${compact ? 'btn-sm' : ''}`} onClick={() => cameraRef.current?.click()}><Camera size={17} /> {label}</button>
      <button type="button" className={`btn ${compact ? 'btn-sm' : ''}`} onClick={() => galleryRef.current?.click()}><ImageIcon size={17} /> Файлаас</button>
    </span>
  )
}

export function PhotoPicker({ file, onChange, emptyText }: { file?: File; onChange: (file: File | undefined) => void; emptyText: string }) {
  const [preview, setPreview] = useState<string>()
  const [error, setError] = useState('')

  useEffect(() => {
    if (!file) { setPreview(undefined); return }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const pick = async (next: File) => {
    const problem = await checkPhoto(next)
    if (problem) { setError(problem); return }
    setError('')
    onChange(next)
  }

  return (
    <div className="picker">
      <div className={`picker-box ${preview ? 'has-photo' : ''}`}>
        {preview
          ? <img src={preview} alt="Сонгосон зураг" />
          : <span className="picker-empty"><Camera size={26} />{emptyText}</span>}
        {preview && (
          <button type="button" className="icon-btn picker-remove" aria-label="Зургийг хасах" onClick={() => onChange(undefined)}><Trash2 size={17} /></button>
        )}
      </div>
      <PhotoButtons onPick={pick} label={preview ? 'Дахин авах' : 'Зураг авах'} />
      {error && <p className="form-error"><AlertTriangle size={15} />{error}</p>}
    </div>
  )
}
