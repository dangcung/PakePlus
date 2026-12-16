window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// ==========================================
// 1. GIỮ NGUYÊN CODE CŨ (CHẶN MỞ TAB MỚI)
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
// 2. TỰ ĐỘNG NHẬP THÔNG TIN ĐĂNG NHẬP
// ==========================================
const LOGIN_CONFIG = {
    username: 'admin',
    password: 'D@ngcung22021982',
    // Chỉnh lại selector cho khớp với trang web của bạn (nhấn F12 để soi)
    userSelector: 'input[type="text"], input[type="email"], input[name="username"]',
    passSelector: 'input[type="password"]',
    submitSelector: 'button[type="submit"]',
    autoSubmit: false // Đổi thành true nếu muốn tự động bấm nút Đăng nhập
}

// Hàm gán giá trị tương thích với cả web thuần lẫn React/Vue/Angular
const setNativeValue = (element, value) => {
    const valueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
    ).set
    valueSetter.call(element, value)
    element.dispatchEvent(new Event('input', { bubbles: true }))
    element.dispatchEvent(new Event('change', { bubbles: true }))
}

const autoFillLogin = () => {
    const userInput = document.querySelector(LOGIN_CONFIG.userSelector)
    const passInput = document.querySelector(LOGIN_CONFIG.passSelector)

    if (userInput && passInput) {
        // Chỉ điền nếu ô đang trống để tránh ghi đè khi bạn muốn sửa tay
        if (!userInput.value) setNativeValue(userInput, LOGIN_CONFIG.username)
        if (!passInput.value) setNativeValue(passInput, LOGIN_CONFIG.password)

        if (LOGIN_CONFIG.autoSubmit) {
            const submitBtn = document.querySelector(LOGIN_CONFIG.submitSelector)
            if (submitBtn) {
                setTimeout(() => submitBtn.click(), 500)
            }
        }
        return true // Đã điền xong
    }
    return false
}

// Chạy ngay khi trang tải và theo dõi nếu form đăng nhập load sau (SPA/Popup)
const initAutoLogin = () => {
    if (autoFillLogin()) return

    const observer = new MutationObserver(() => {
        if (autoFillLogin()) {
            observer.disconnect() // Điền xong thì ngắt theo dõi để đỡ tốn RAM
        }
    })

    observer.observe(document.body || document.documentElement, {
        childList: true,
        subtree: true
    })

    // Tự hủy theo dõi sau 15 giây nếu trang này không có form đăng nhập
    setTimeout(() => observer.disconnect(), 15000)
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAutoLogin)
} else {
    initAutoLogin()
}
