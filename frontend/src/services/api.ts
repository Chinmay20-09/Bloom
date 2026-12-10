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