window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// ==========================================
// 2. TỰ ĐỘNG NHẬP & ĐĂNG NHẬP (FIX LỖI MÃ HÓA MODEM VNPT)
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

const findSubmitButton = (doc) => {
    // 1. Tìm theo thuộc tính phổ biến
    const directBtn = doc.querySelector(
        'button[type="submit"], input[type="submit"], input[type="button"][onclick], button[onclick], a[onclick*="login" i], #btnLogin, #loginBtn, #Login_button'
    )
    if (directBtn) return directBtn

    // 2. Tìm theo chữ hiển thị trên nút (Login / Đăng nhập / Sign in)
    const candidates = doc.querySelectorAll('button, input[type="button"], a, div, span')
    for (const el of candidates) {
        const text = (el.innerText || el.value || '').trim().toLowerCase()
        if (text === 'login' || text === 'đăng nhập' || text === 'sign in' || text === 'submit') {
            return el
        }
    }
    return null
}

const pressEnter = (el) => {
    el.focus()
    ;['keydown', 'keypress', 'keyup'].forEach((type) => {
        el.dispatchEvent(
            new KeyboardEvent(type, {
                key: 'Enter',
                code: 'Enter',
                keyCode: 13,
                which: 13,
                bubbles: true,
                cancelable: true
            })
        )
    })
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
                submitBtn.click()
            } else {
                // Nếu không thấy nút, giả lập nhấn phím Enter ở ô mật khẩu
                pressEnter(passInput)
            }
        }, 500)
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