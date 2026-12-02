window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动，这里可以解决80%的问题，也可以生产1000+的bug
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)

    // [TÍCH HỢP] 1. Kiểm tra và chặn liên kết quảng cáo rác trước tiên
    if (origin && origin.href) {
        try {
            const targetUrl = new URL(origin.href, window.location.href);
            // Nếu link trỏ ra ngoài tên miền phim VÀ có target="_blank" -> Chặn ngay lập tức
            if (targetUrl.hostname !== window.location.hostname && origin.target === '_blank') {
                e.preventDefault();
                e.stopImmediatePropagation();
                console.log('Đã chặn chuyển hướng quảng cáo:', origin.href);
                return; // Ngắt luồng, không cho mã mặc định bên dưới chạy tiếp
            }
        } catch (err) {}
    }

    // [MẶC ĐỊNH] Xử lý mở liên kết phim bình thường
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

// [TÍCH HỢP] 2. Ép chặn hoàn toàn các cửa sổ popup quảng cáo
window.open = function () {
    console.log('Đã chặn popup quảng cáo');
    return null;
}

document.addEventListener('click', hookClick, { capture: true })

// 3. Tự động quét và xóa banner/lớp phủ quảng cáo trên giao diện
;(function() {
    const adSelectors = [
        '.adsbygoogle', '[id*="google_ads"]', '[class*="ad-banner"]',
        '[class*="ads-"]', '[id*="ads-"]', '.popup-overlay',
        'iframe[src*="doubleclick"]', 'iframe[src*="googlesyndication"]'
    ];
    const cleanAds = () => {
        adSelectors.forEach(s => {
            document.querySelectorAll(s).forEach(el => el.remove());
        });
    };
    cleanAds();
    new MutationObserver(cleanAds).observe(document.documentElement, { childList: true, subtree: true });
})();