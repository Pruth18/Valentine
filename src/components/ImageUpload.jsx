import { useState, useRef, useCallback } from 'react'
import { isValidImageType, isValidFileSize, compressImage } from '../utils/imageUtils'

export default function ImageUpload({ value, onChange }) {
    const [isDragOver, setIsDragOver] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const fileInputRef = useRef(null)

    const processFile = useCallback(async (file) => {
        setError(null)

        if (!isValidImageType(file)) {
            setError('Please select a valid image (JPEG, PNG, WebP, or GIF)')
            return
        }
        if (!isValidFileSize(file)) {
            setError('Image must be under 5 MB. Please choose a smaller file.')
            return
        }

        setLoading(true)
        try {
            const base64 = await compressImage(file, 400, 0.65)
            onChange(base64)
        } catch {
            setError('Failed to process image. Please try another file.')
        } finally {
            setLoading(false)
        }
    }, [onChange])

    const handleFileChange = (e) => {
        const file = e.target.files?.[0]
        if (file) processFile(file)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragOver(false)
        const file = e.dataTransfer.files?.[0]
        if (file) processFile(file)
    }

    const handleDragOver = (e) => { e.preventDefault(); setIsDragOver(true) }
    const handleDragLeave = () => setIsDragOver(false)

    const handleRemove = () => {
        onChange(null)
        setError(null)
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    // If we already have a preview, show it
    if (value) {
        return (
            <div style={{ textAlign: 'center' }}>
                <div className="image-preview-container">
                    <img src={value} alt="Preview" className="image-preview" />
                    <button
                        type="button"
                        className="remove-image-btn"
                        onClick={handleRemove}
                        aria-label="Remove image"
                        title="Remove photo"
                    >
                        ✕
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div
                className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                aria-label="Upload an image"
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click() }}
            >
                {loading ? (
                    <>
                        <span className="upload-icon"><span className="spinner"></span></span>
                        <p className="upload-text">Compressing image…</p>
                    </>
                ) : (
                    <>
                        <span className="upload-icon">📷</span>
                        <p className="upload-text">
                            Drag & drop a photo here, or <strong>tap to browse</strong>
                        </p>
                        <p className="upload-hint">JPEG, PNG, WebP, or GIF — max 5 MB</p>
                    </>
                )}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    capture="user"
                    onChange={handleFileChange}
                    tabIndex={-1}
                    aria-hidden="true"
                />
            </div>
            {error && (
                <p style={{ color: '#e63946', fontSize: '0.82rem', marginTop: 8 }}>
                    ⚠ {error}
                </p>
            )}
        </div>
    )
}
