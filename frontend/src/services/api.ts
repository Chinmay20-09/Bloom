const API_URL = 'http://localhost:8000'

export async function createMood(mood: number) {
    const response = await fetch(`${API_URL}/moods`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mood }),
    })

    if (!response.ok) {
        throw new Error('Failed to save mood')
    }

    return response.json()
}
export async function FetchMood(){
    const response = await fetch(`${API_URL}/moods`, {
        method: 'Get',
        headers: {
            'Content-Type': 'application/json',
        },
    })

    if (!response.ok) {
        throw new Error('Failed to save mood')
    }

    return response.json()
}

export interface JournalEntry {
    journal_id: number
    title: string
    content: string
    mood: number
    img: string
    created_at: string
}

export async function createJournal(title: string, content: string, mood: number, img: string) {
    let response: Response
    try {
        response = await fetch(`${API_URL}/journals`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, content, mood, img }),
        })
    } catch (error) {
        throw new Error('Unable to reach the local journal service. Start the backend and try again.', { cause: error })
    }

if (!response.ok) {
    throw new Error('Failed to save journal entry')
}

return response.json()
}

export async function fetchJournal(): Promise<JournalEntry[]> {
    let response: Response
    try {
        response = await fetch(`${API_URL}/journals`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
    } catch (error) {
        throw new Error('Unable to reach the local journal service. Start the backend and try again.', { cause: error })
    }
    if (!response.ok) {
        throw new Error('Failed to load journal entries')
    }

    return response.json()
}