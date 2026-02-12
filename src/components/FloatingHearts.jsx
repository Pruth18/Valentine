import { useMemo } from 'react'

const HEART_CHARS = ['❤', '💕', '💖', '💗', '💘', '🌹', '✨', '💝', '💞', '😍', '🥰', '😘', '🫀']

export default function FloatingHearts({ count = 150 }) {
    const hearts = useMemo(() => {
        return Array.from({ length: count }, (_, i) => {
            const char = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)]
            const left = Math.random() * 100
            const size = 14 + Math.random() * 22
            const duration = 10 + Math.random() * 18
            const delay = Math.random() * duration
            const startOpacity = 0.15 + Math.random() * 0.45

            return { id: i, char, left, size, duration, delay, startOpacity }
        })
    }, [count])

    return (
        <div className="hearts-container" aria-hidden="true">
            {hearts.map((h) => (
                <span
                    key={h.id}
                    className="floating-heart"
                    style={{
                        left: `${h.left}%`,
                        fontSize: `${h.size}px`,
                        animationDuration: `${h.duration}s`,
                        animationDelay: `${h.delay}s`,
                        opacity: h.startOpacity,
                    }}
                >
                    {h.char}
                </span>
            ))}
        </div>
    )
}
