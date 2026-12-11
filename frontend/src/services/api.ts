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

export async function createJournal(title: Text,content: Text,mood: number,img: Text){
    const response = await fetch(`${API_URL}/journals`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title,content,mood,img }),
})

if (!response.ok) {
    throw new Error('Failed to save mood')
}

return response.json()
}

export async function fetchJournal(){
    const response = await fetch(`${API_URL}/journals`,{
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