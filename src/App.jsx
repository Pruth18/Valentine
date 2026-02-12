import { useMemo } from 'react'
import { parseGreetingParams } from './utils/urlUtils'
import CreationPage from './components/CreationPage'
import GreetingPage from './components/GreetingPage'
import FloatingHearts from './components/FloatingHearts'

export default function App() {
    const greetingData = useMemo(() => parseGreetingParams(), [])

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
