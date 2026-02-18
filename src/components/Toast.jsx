import { useState, useEffect } from 'react'

export default function Toast() {
    const [msg, setMsg] = useState('')
    const [show, setShow] = useState(false)

    useEffect(() => {
        window.showToast = (message) => {
            setMsg(message)
            setShow(true)
            setTimeout(() => setShow(false), 3500)
        }
    }, [])

    return (
        <div className={`toast ${show ? 'show' : ''}`}>
            <span className="toast-icon">✓</span>
            <span>{msg}</span>
        </div>
    )
}
