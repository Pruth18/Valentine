import { useState } from 'react'
import ImageUpload from './ImageUpload'
import {
    buildGreetingUrl,
    copyToClipboard,
    estimateUrlLength,
    getWhatsAppShareUrl,
    getTwitterShareUrl,
    getFacebookShareUrl,
    getSmsShareUrl,
    getEmailShareUrl,
} from '../utils/urlUtils'

const MAX_MSG_LEN = 200

export default function CreationPage() {
    const [name, setName] = useState('')
    const [photo, setPhoto] = useState(null)
    const [message, setMessage] = useState('')
    const [generatedUrl, setGeneratedUrl] = useState(null)
    const [urlWarning, setUrlWarning] = useState(false)
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const showToast = (msg) => {
        setToast(msg)
        setTimeout(() => setToast(null), 2500)
    }

    const handleGenerate = async () => {
        if (!name.trim()) {
            showToast('Please enter the recipient\'s name')
            return
        }
        if (!photo) {
            showToast('Please upload a photo')
            return
        }

        setLoading(true)
        setGeneratedUrl(null)

        try {
            // Try the short-URL API first (works on Vercel)
            const res = await fetch('/api/store', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    photo,
                    message: message.trim() || '',
                }),
            })

            if (res.ok) {
                const { id } = await res.json()
                const url = `${window.location.origin}/?id=${id}`
                setGeneratedUrl(url)
                setUrlWarning(false)
                setLoading(false)
                return
            }
        } catch {
            // API not available (local dev) — fall through to hash approach
        }

        // Fallback: hash-based URL (works locally without Vercel Blob)
        const url = buildGreetingUrl(name.trim(), photo, message.trim() || '')
        setGeneratedUrl(url)
        setUrlWarning(estimateUrlLength(url) > 5000)
        setLoading(false)
    }

    const handleCopy = async () => {
        if (!generatedUrl) return
        const ok = await copyToClipboard(generatedUrl)
        showToast(ok ? '✅ Link copied to clipboard!' : '❌ Could not copy — try manually')
    }

    const handlePreview = () => {
        if (generatedUrl) window.open(generatedUrl, '_blank')
    }

    return (
        <div className="creation-page">
            <div className="creation-container">
                {/* Header */}
                <div className="creation-header">
                    <h1>💕 Valentine's Day Greeting</h1>
                    <p className="subtitle">Create something special for someone you love</p>
                </div>

                {/* Form Card */}
                <div className="creation-form glass-card">
                    {/* Name */}
                    <div className="form-group">
                        <label htmlFor="recipientName">Recipient's Name *</label>
                        <input
                            id="recipientName"
                            className="form-input"
                            type="text"
                            placeholder="e.g. Sarah"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            maxLength={60}
                            required
                        />
                    </div>

                    {/* Photo Upload */}
                    <div className="form-group">
                        <label>Their Photo *</label>
                        <ImageUpload value={photo} onChange={setPhoto} />
                    </div>

                    {/* Message */}
                    <div className="form-group">
                        <label htmlFor="customMsg">Custom Message <span style={{ opacity: 0.5 }}>(optional)</span></label>
                        <textarea
                            id="customMsg"
                            className="form-input"
                            placeholder="Write a sweet message…"
                            value={message}
                            onChange={(e) => setMessage(e.target.value.slice(0, MAX_MSG_LEN))}
                            rows={3}
                        />
                        <div className={`char-counter ${message.length > MAX_MSG_LEN - 20 ? 'warning' : ''}`}>
                            {message.length}/{MAX_MSG_LEN}
                        </div>
                    </div>

                    {/* Generate Button */}
                    <button
                        className="btn-primary"
                        onClick={handleGenerate}
                        disabled={loading}
                        style={{ width: '100%', marginTop: 4 }}
                    >
                        {loading ? <><span className="spinner" /> Generating…</> : '💌 Generate Greeting Link'}
                    </button>

                    {/* Result */}
                    {generatedUrl && (
                        <div className="link-result">
                            <a className="link-url" href={generatedUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>{generatedUrl}</a>

                            <div className="link-actions">
                                <button className="btn-primary" onClick={handleCopy} style={{ flex: 1 }}>
                                    📋 Copy Link
                                </button>
                                <button className="btn-secondary" onClick={handlePreview} style={{ flex: 1 }}>
                                    👁 Preview
                                </button>
                            </div>

                            {urlWarning && (
                                <div className="url-warning">
                                    <span>⚠️</span>
                                    <span>Falling back to a long URL. Set up Vercel Blob storage for short shareable links.</span>
                                </div>
                            )}

                            {/* Share buttons */}
                            <div className="share-buttons">
                                <a className="share-btn whatsapp" href={getWhatsAppShareUrl(generatedUrl)} target="_blank" rel="noopener noreferrer">
                                    💬 WhatsApp
                                </a>
                                <a className="share-btn twitter" href={getTwitterShareUrl(generatedUrl)} target="_blank" rel="noopener noreferrer">
                                    🐦 Twitter
                                </a>
                                <a className="share-btn facebook" href={getFacebookShareUrl(generatedUrl)} target="_blank" rel="noopener noreferrer">
                                    📘 Facebook
                                </a>
                                <a className="share-btn sms" href={getSmsShareUrl(generatedUrl)}>
                                    💬 SMS
                                </a>
                                <a className="share-btn email" href={getEmailShareUrl(generatedUrl)}>
                                    📧 Email
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {toast && <div className="toast">{toast}</div>}
        </div>
    )
}
