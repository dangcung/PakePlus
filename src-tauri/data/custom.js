window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动，这里可以解决80%的问题，也可以生产1000+的bug
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)
    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        e.preventDefault()
        console.log('handle origin', origin)
        location.href = origin.href
    } else {
        console.log('not handle origin', origin)
    }
}

window.open = function (url, target, features) {
    console.log('open', url, target, features)
    location.href = url
}

document.addEventListener('click', hookClick, { capture: true })

// --- ĐOẠN MÃ TỰ ĐỘNG ĐIỀN VÀ BẤM ĐĂNG NHẬP ---
window.addEventListener('load', function () {
    setTimeout(function () {
        const userField = document.querySelector(
            'input[type="text"], input[name*="user"], input[id*="user"]'
        )
        const passField = document.querySelector('input[type="password"]')

        if (userField && passField) {
            userField.value = 'admin' // Thay bằng tên đăng nhập của bạn
            passField.value = 'Minhson123' // Thay bằng mật khẩu của bạn

            userField.dispatchEvent(new Event('input', { bubbles: true }))
            passField.dispatchEvent(new Event('input', { bubbles: true }))

            // Chờ 0.5 giây rồi tự động bấm nút Đăng nhập
            setTimeout(function () {
                const loginBtn = document.querySelector(
                    'button[type="submit"], input[type="submit"], button[id*="login"], button[class*="login"], .login-btn, #loginBtn'
                )
                if (loginBtn) {
                    loginBtn.click()
                }
            }, 500)
        }
    }, 1000)
})
