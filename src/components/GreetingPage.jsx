import { useState } from 'react'
import MusicPlayer from './MusicPlayer'

const DEFAULT_MESSAGE =
    'You make every day feel like Valentine\'s Day. Thank you for being the most amazing person in my life. Happy Valentine\'s Day! ❤️'

const QUOTES = [
    '"In all the world, there is no heart for me like yours." — Maya Angelou',
    '"I have found the one whom my soul loves."',
    '"Whatever our souls are made of, yours and mine are the same." — Emily Brontë',
    '"Love is composed of a single soul inhabiting two bodies." — Aristotle',
    '"You are my sun, my moon, and all my stars." — E.E. Cummings',
]

export default function GreetingPage({ data }) {
    const { name, photo, message } = data
    const [imageError, setImageError] = useState(false)

    const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)]
    const displayMessage = message || DEFAULT_MESSAGE

    const handleCreateOwn = () => {
        window.location.href = window.location.origin + window.location.pathname
    }

    return (
        <div className="greeting-page">
            <div className="greeting-card glass-card">
                {/* Title */}
                <h1 className="greeting-title">Happy Valentine's Day</h1>
                <p className="greeting-subtitle">{name} 💕</p>

                {/* Photo */}
                <div className="greeting-photo-frame">
                    {photo && !imageError ? (
                        <>
                            <img
                                src={photo}
                                alt={`Photo of ${name}`}
                                className="greeting-photo"
                                onError={() => setImageError(true)}
                                loading="lazy"
                            />
                            <div className="greeting-photo-glow" />
                        </>
                    ) : (
                        <div className="photo-placeholder" role="img" aria-label="Heart placeholder">
                            💖
                        </div>
                    )}
                </div>

                {/* Message */}
                <p className="greeting-message">"{displayMessage}"</p>

                {/* Divider */}
                <div className="greeting-divider" />

                {/* Quote */}
                <p className="greeting-quote">{quote}</p>

                {/* Footer */}
                <div className="greeting-footer">
                    <button className="btn-secondary" onClick={handleCreateOwn}>
                        💌 Create Your Own Greeting
                    </button>
                </div>
            </div>

            <MusicPlayer />
        </div>
    )
}
