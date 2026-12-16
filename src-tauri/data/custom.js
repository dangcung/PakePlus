window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// ==========================================
// 2. TỰ ĐỘNG NHẬP & ĐĂNG NHẬP (HỖ TRỢ MODEM VNPT / IFRAME)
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
}

const tryFillInDoc = (doc) => {
    if (!doc) return false

    const passInput = doc.querySelector('input[type="password"]')
    if (!passInput) return false

    // Tìm ô tài khoản (ưu tiên các ô text/email hiển thị trước ô mật khẩu)
    const userInput = doc.querySelector(
        'input[type="text"]:not([style*="display: none"]), input[type="email"], input[name*="user" i], input[id*="user" i], input[name*="name" i]'
    )

    if (userInput && !userInput.value) setNativeValue(userInput, LOGIN_CONFIG.username)
    if (!passInput.value) setNativeValue(passInput, LOGIN_CONFIG.password)

    if (LOGIN_CONFIG.autoSubmit) {
        // Quét các kiểu nút đăng nhập phổ biến trên modem VNPT (ZTE/Huawei/iGate)
        const submitBtn = doc.querySelector(
            'button[type="submit"], input[type="submit"], input[type="button"][value*="Login" i], input[type="button"][value*="Đăng nhập" i], input[id*="login" i], button[id*="login" i], #btnLogin, #loginBtn, .login-btn'
        )

        setTimeout(() => {
            if (submitBtn) {
                submitBtn.click()
            } else if (passInput.form) {
                passInput.form.submit()
            }
        }, 400)
    }
    return true
}

const autoFillLogin = () => {
    // 1. Thử tìm ở trang chính
    if (tryFillInDoc(document)) return true

    // 2. Thử tìm bên trong tất cả frame / iframe (nếu có)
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

// Chạy lặp mỗi 500ms trong tối đa 10 giây để đợi trang/frame load xong hẳn
let attempts = 0
const loginTimer = setInterval(() => {
    attempts++
    if (autoFillLogin() || attempts >= 20) {
        clearInterval(loginTimer)
    }
}, 500)