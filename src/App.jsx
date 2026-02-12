import { useState, useEffect } from 'react'
import { parseGreetingParams } from './utils/urlUtils'
import CreationPage from './components/CreationPage'
import GreetingPage from './components/GreetingPage'
import FloatingHearts from './components/FloatingHearts'

export default function App() {
    const [greetingData, setGreetingData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadGreeting() {
            // 1. Check for short ID in query params: ?id=abc123
            const params = new URLSearchParams(window.location.search)
            const id = params.get('id')

            if (id) {
                try {
                    const res = await fetch(`/api/greeting?id=${encodeURIComponent(id)}`)
                    if (res.ok) {
                        const data = await res.json()
                        if (data && data.name) {
                            setGreetingData(data)
                            setLoading(false)
                            return
                        }
                    }
                } catch (e) {
                    console.error('Failed to fetch greeting:', e)
                }
            }

            // 2. Fallback: check for hash-based params (backward compatibility)
            const hashData = parseGreetingParams()
            if (hashData) {
                setGreetingData(hashData)
            }

            setLoading(false)
        }

        loadGreeting()
    }, [])

    if (loading) {
        return (
            <>
                <FloatingHearts />
                <div className="greeting-page">
                    <div className="greeting-card glass-card" style={{ textAlign: 'center', padding: '60px 40px' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>💕</div>
                        <p className="font-script" style={{ fontSize: '1.4rem', color: 'var(--clr-gold-light)' }}>
                            Loading your Valentine's greeting…
                        </p>
                        <div className="spinner" style={{ marginTop: '24px' }} />
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <FloatingHearts />
            {greetingData ? (
                <GreetingPage data={greetingData} />
            ) : (
                <CreationPage />
            )}
        </>
    )
}
