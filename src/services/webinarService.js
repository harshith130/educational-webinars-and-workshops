import { get, set } from './storageService'

const KEY = 'webinar_events'

function seedWebinars() {
    const existing = get(KEY)
    if (existing) return
    set(KEY, [
        {
            id: 'w-1',
            title: 'Introduction to Machine Learning',
            type: 'Webinar',
            category: 'Technology',
            description: 'A beginner-friendly webinar covering the fundamentals of machine learning, including supervised and unsupervised learning, neural networks, and real-world applications.',
            speaker: 'Dr. Sarah Chen',
            speakerBio: 'AI Researcher at MIT with 15+ years of experience in machine learning and data science.',
            date: '2026-03-15',
            time: '10:00',
            duration: '90 min',
            capacity: 200,
            platform: 'Zoom',
            status: 'Upcoming',
            image: '🤖',
            tags: ['AI', 'Machine Learning', 'Beginner'],
            createdAt: new Date().toISOString()
        },
        {
            id: 'w-2',
            title: 'Advanced React Patterns Workshop',
            type: 'Workshop',
            category: 'Web Development',
            description: 'Hands-on workshop exploring advanced React patterns including compound components, render props, custom hooks, and state machines for complex UI logic.',
            speaker: 'James Rodriguez',
            speakerBio: 'Senior Frontend Engineer at Google, React contributor.',
            date: '2026-03-20',
            time: '14:00',
            duration: '3 hours',
            capacity: 50,
            platform: 'Google Meet',
            status: 'Upcoming',
            image: '⚛️',
            tags: ['React', 'JavaScript', 'Advanced'],
            createdAt: new Date().toISOString()
        },
        {
            id: 'w-3',
            title: 'Cloud Architecture Best Practices',
            type: 'Webinar',
            category: 'Cloud Computing',
            description: 'Learn how to design scalable, fault-tolerant cloud architectures using AWS, Azure, and GCP. Covers microservices, containerization, and serverless patterns.',
            speaker: 'Priya Sharma',
            speakerBio: 'Cloud Solutions Architect at AWS with expertise in distributed systems.',
            date: '2026-03-25',
            time: '11:00',
            duration: '60 min',
            capacity: 300,
            platform: 'Zoom',
            status: 'Upcoming',
            image: '☁️',
            tags: ['AWS', 'Cloud', 'Architecture'],
            createdAt: new Date().toISOString()
        },
        {
            id: 'w-4',
            title: 'UI/UX Design Fundamentals',
            type: 'Workshop',
            category: 'Design',
            description: 'Interactive workshop covering design thinking, wireframing, prototyping, and usability testing. Build a complete design from scratch using Figma.',
            speaker: 'Emma Wilson',
            speakerBio: 'Lead Designer at Spotify, specializing in user experience research.',
            date: '2026-02-10',
            time: '09:00',
            duration: '4 hours',
            capacity: 40,
            platform: 'Zoom',
            status: 'Completed',
            image: '🎨',
            tags: ['UI/UX', 'Design', 'Figma'],
            recordingUrl: 'https://example.com/recording/ux-fundamentals',
            createdAt: new Date().toISOString()
        },
        {
            id: 'w-5',
            title: 'Data Science with Python',
            type: 'Webinar',
            category: 'Data Science',
            description: 'Comprehensive webinar on data analysis, visualization, and predictive modeling using Python, Pandas, and Scikit-learn.',
            speaker: 'Dr. Michael Lee',
            speakerBio: 'Data Science Lead at Netflix, PhD in Statistics from Stanford.',
            date: '2026-02-05',
            time: '15:00',
            duration: '90 min',
            capacity: 250,
            platform: 'Google Meet',
            status: 'Completed',
            image: '📊',
            tags: ['Python', 'Data Science', 'Analytics'],
            recordingUrl: 'https://example.com/recording/data-science-python',
            createdAt: new Date().toISOString()
        },
        {
            id: 'w-6',
            title: 'Cybersecurity Essentials',
            type: 'Webinar',
            category: 'Security',
            description: 'Understanding common cyber threats, secure coding practices, and how to protect your applications and data from modern security vulnerabilities.',
            speaker: 'Alex Turner',
            speakerBio: 'Cybersecurity Consultant, former NSA analyst, CISSP certified.',
            date: '2026-04-02',
            time: '13:00',
            duration: '75 min',
            capacity: 150,
            platform: 'Zoom',
            status: 'Upcoming',
            image: '🔐',
            tags: ['Security', 'Cybersecurity', 'OWASP'],
            createdAt: new Date().toISOString()
        }
    ])
}
seedWebinars()

export async function getWebinars() {
    return get(KEY) || []
}

export async function getUpcomingWebinars() {
    const all = get(KEY) || []
    return all.filter(w => w.status === 'Upcoming')
}

export async function getCompletedWebinars() {
    const all = get(KEY) || []
    return all.filter(w => w.status === 'Completed')
}

export async function getWebinarById(id) {
    const all = get(KEY) || []
    return all.find(w => w.id === id) || null
}

export async function addWebinar(data) {
    const all = get(KEY) || []
    const webinar = {
        id: crypto.randomUUID(),
        ...data,
        status: data.status || 'Upcoming',
        image: data.image || '📹',
        tags: data.tags || [],
        createdAt: new Date().toISOString()
    }
    all.push(webinar)
    set(KEY, all)
    return webinar
}

export async function updateWebinar(id, data) {
    const all = get(KEY) || []
    const idx = all.findIndex(w => w.id === id)
    if (idx === -1) throw new Error('Webinar not found')
    all[idx] = { ...all[idx], ...data }
    set(KEY, all)
    return all[idx]
}

export async function deleteWebinar(id) {
    const all = get(KEY) || []
    set(KEY, all.filter(w => w.id !== id))
}
