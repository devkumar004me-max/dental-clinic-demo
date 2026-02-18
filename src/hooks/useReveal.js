import { useEffect, useRef } from 'react'

export default function useReveal() {
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const delay = entry.target.dataset.delay || 0
                        setTimeout(() => entry.target.classList.add('visible'), Number(delay))
                    }
                })
            },
            { threshold: 0.12 }
        )

        const el = ref.current
        if (!el) return
        const items = el.querySelectorAll('.reveal')
        items.forEach(item => observer.observe(item))
        return () => items.forEach(item => observer.unobserve(item))
    }, [])

    return ref
}
