import { get, set } from './storageService'

const KEY = 'webinar_resources'

function seedResources() {
    const existing = get(KEY)
    if (existing) return
    set(KEY, [
        {
            id: 'r-1',
            webinarId: 'w-4',
            webinarTitle: 'UI/UX Design Fundamentals',
            title: 'UI/UX Workshop Slides',
            type: 'Slides',
            description: 'Complete slide deck from the UI/UX Design Fundamentals workshop covering design thinking, wireframing, and prototyping.',
            fileUrl: '#',
            uploadedAt: new Date().toISOString()
        },
        {
            id: 'r-2',
            webinarId: 'w-4',
            webinarTitle: 'UI/UX Design Fundamentals',
            title: 'Figma Project Template',
            type: 'Template',
            description: 'Starter Figma file used in the workshop with pre-built components and design system.',
            fileUrl: '#',
            uploadedAt: new Date().toISOString()
        },
        {
            id: 'r-3',
            webinarId: 'w-5',
            webinarTitle: 'Data Science with Python',
            title: 'Jupyter Notebooks — Data Analysis',
            type: 'Code',
            description: 'Collection of Jupyter notebooks with exercises and solutions covered during the webinar.',
            fileUrl: '#',
            uploadedAt: new Date().toISOString()
        },
        {
            id: 'r-4',
            webinarId: 'w-5',
            webinarTitle: 'Data Science with Python',
            title: 'Dataset Collection',
            type: 'Dataset',
            description: 'Curated datasets used for hands-on practice during the Data Science webinar.',
            fileUrl: '#',
            uploadedAt: new Date().toISOString()
        },
        {
            id: 'r-5',
            webinarId: 'w-5',
            webinarTitle: 'Data Science with Python',
            title: 'Session Recording',
            type: 'Recording',
            description: 'Full recording of the Data Science with Python webinar session.',
            fileUrl: '#',
            uploadedAt: new Date().toISOString()
        }
    ])
}
seedResources()

export async function getResources() {
    return get(KEY) || []
}

export async function getResourcesByWebinar(webinarId) {
    const all = get(KEY) || []
    return all.filter(r => r.webinarId === webinarId)
}

export async function addResource(data) {
    const all = get(KEY) || []
    const resource = {
        id: crypto.randomUUID(),
        ...data,
        uploadedAt: new Date().toISOString()
    }
    all.push(resource)
    set(KEY, all)
    return resource
}

export async function updateResource(id, data) {
    const all = get(KEY) || []
    const idx = all.findIndex(r => r.id === id)
    if (idx === -1) throw new Error('Resource not found')
    all[idx] = { ...all[idx], ...data }
    set(KEY, all)
    return all[idx]
}

export async function deleteResource(id) {
    const all = get(KEY) || []
    set(KEY, all.filter(r => r.id !== id))
}
