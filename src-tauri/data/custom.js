window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// ==========================================
// 1. CHẶN MỞ TAB MỚI / POPUP
// ==========================================
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        e.preventDefault()
        location.href = origin.href
    }
}

window.open = function (url, target, features) {
    if (url) location.href = url
}

document.addEventListener('click', hookClick, { capture: true })

// ==========================================
// 2. TỰ ĐỘNG NHẬP & ĐĂNG NHẬP MODEM VNPT
// ==========================================
const LOGIN_CONFIG = {
    username: 'admin',
    password: 'D@ngcung22021982',
    autoSubmit: true
}

const setNativeValue = (element, value) => {
    const valueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
    ).set
    valueSetter.call(element, value)
    element.dispatchEvent(new Event('input', { bubbles: true }))
    element.dispatchEvent(new Event('change', { bubbles: true }))
    element.dispatchEvent(new Event('keyup', { bubbles: true }))
}

const triggerMouseClick = (el) => {
    ;['mouseover', 'mousedown', 'mouseup', 'click'].forEach((eventType) => {
        el.dispatchEvent(
            new MouseEvent(eventType, {
                view: window,
                bubbles: true,
                cancelable: true,
                buttons: 1
            })
        )
    })
}

const findSubmitButton = (doc) => {
    const fonts = doc.querySelectorAll('font')
    for (const el of fonts) {
        if (el.textContent.trim().toLowerCase() === 'đăng nhập') {
            return el.closest('a, button, [onclick], td, div') || el
        }
    }
    return null
}

const tryFillInDoc = (doc) => {
    if (!doc) return false

    const passInput = doc.querySelector('input[type="password"]')
    if (!passInput) return false

    const userInput = doc.querySelector(
        'input[type="text"]:not([style*="display: none"]), input[type="email"], input[name*="user" i], input[id*="user" i], input[name*="name" i]'
    )

    if (userInput && !userInput.value) setNativeValue(userInput, LOGIN_CONFIG.username)
    if (!passInput.value) setNativeValue(passInput, LOGIN_CONFIG.password)

    if (LOGIN_CONFIG.autoSubmit) {
        setTimeout(() => {
            const submitBtn = findSubmitButton(doc)
            if (submitBtn) {
                triggerMouseClick(submitBtn)
            }
        }, 600)
    }
    return true
}

const autoFillLogin = () => {
    if (tryFillInDoc(document)) return true

    const frames = document.querySelectorAll('iframe, frame')
    for (const frame of frames) {
        try {
            if (tryFillInDoc(frame.contentDocument || frame.contentWindow.document)) {
                return true
            }
        } catch (e) {}
    }
    return false
}

let attempts = 0
const loginTimer = setInterval(() => {
    attempts++
    if (autoFillLogin() || attempts >= 20) {
        clearInterval(loginTimer)
    }
}, 500)