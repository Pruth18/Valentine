import { useState, useRef, useEffect, useCallback } from 'react'

// Place your MP3 file at: public/music/romantic-bg.mp3
const MUSIC_URL = '/music/romantic-bg.mp3'

export default function MusicPlayer() {
    const audioRef = useRef(null)
    const [playing, setPlaying] = useState(false)
    const [showPrompt, setShowPrompt] = useState(true)
    const [ready, setReady] = useState(false)

    useEffect(() => {
        const audio = new Audio(MUSIC_URL)
        audio.loop = true
        audio.volume = 0
        audio.preload = 'auto'
        audioRef.current = audio

        audio.addEventListener('canplaythrough', () => setReady(true))

        // Try auto-play
        const tryPlay = async () => {
            try {
                await audio.play()
                fadeIn(audio)
                setPlaying(true)
                setShowPrompt(false)
            } catch {
                // Autoplay blocked — user will need to click
            }
        }
        tryPlay()

        return () => {
            audio.pause()
            audio.src = ''
        }
    }, [])

    // Fade-in volume
    const fadeIn = (audio, target = 0.5, step = 0.02, intervalMs = 60) => {
        const iv = setInterval(() => {
            if (audio.volume < target) {
                audio.volume = Math.min(audio.volume + step, target)
            } else {
                clearInterval(iv)
            }
        }, intervalMs)
    }

    const toggle = useCallback(async () => {
        const audio = audioRef.current
        if (!audio) return

        if (playing) {
            audio.pause()
            setPlaying(false)
        } else {
            try {
                audio.volume = 0
                await audio.play()
                fadeIn(audio)
                setPlaying(true)
                setShowPrompt(false)
            } catch {
                // still blocked
            }
        }
    }, [playing])

    // Dismiss prompt after 6 seconds
    useEffect(() => {
        if (showPrompt) {
            const t = setTimeout(() => setShowPrompt(false), 6000)
            return () => clearTimeout(t)
        }
    }, [showPrompt])

    return (
        <>
            {showPrompt && !playing && (
                <div className="music-prompt">🎵 Tap to play romantic music</div>
            )}
            <button
                className={`music-toggle ${playing ? 'playing' : ''}`}
                onClick={toggle}
                aria-label={playing ? 'Mute music' : 'Play music'}
                title={playing ? 'Mute music' : 'Play music'}
            >
                {playing ? '🔊' : '🔇'}
            </button>
        </>
    )
}
