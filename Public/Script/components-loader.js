function renderGlobalComponents() {
    // 1. Render Navbar
    const navbarSlot = document.querySelector(".navbar, #navbar-slot");
    if (navbarSlot) {
        navbarSlot.innerHTML = `
            <nav class="site-navbar">
                <div class="container nav-inner">
                    <div class="left">
                        <a href="landingpage.html" class="brand">HOKKY RESTO</a>
                    </div>
                    <div class="center">
                        <a href="menupage.html?kategori=all" data-nav-filter="all">Semua Menu</a>
                        <a href="menupage.html?kategori=makanan" data-nav-filter="makanan">Makanan</a>
                        <a href="menupage.html?kategori=minuman" data-nav-filter="minuman">Minuman</a>
                        <a href="menupage.html?kategori=desert" data-nav-filter="desert">Dessert</a>
                    </div>
                    <div class="right">
                        <a href="contact&info.html" class="nav-contact-btn">Info & Kontak</a>
                    </div>
                </div>
            </nav>
        `;

        // Highlight link aktif berdasarkan halaman & parameter kategori
        const currentPage = window.location.pathname.split("/").pop() || "landingpage.html";
        const params = new URLSearchParams(window.location.search);
        const currentCat = params.get("kategori") || "all";

        if (currentPage === "menupage.html") {
            navbarSlot.querySelectorAll(".center a").forEach((link) => {
                if (link.dataset.navFilter === currentCat) {
                    link.classList.add("active");
                }
            });
        } else if (currentPage === "contact&info.html") {
            const contactBtn = navbarSlot.querySelector(".nav-contact-btn");
            if (contactBtn) contactBtn.classList.add("active");
        }
    }

    // 2. Render Footer
    const footerSlot = document.querySelector("#footer-slot, footer");
    if (footerSlot) {
        footerSlot.innerHTML = `
            <div class="footer">
                <div class="container footer-inner">
                    <div class="left">
                        <strong class="footer-brand">HOKKY RESTO</strong>
                        <p>Sajian Nusantara & Asia autentik dengan bahan pilihan. Dijamin hauce!</p>
                    </div>
                    <div class="center">
                        <p>&copy; 2026 Hokky Resto. Hak Cipta Dilindungi.</p>
                        <p class="footer-sub">Harga tertera dalam satuan ribuan Rupiah (k).</p>
                    </div>
                    <div class="right">
                        <p><strong>Butuh bantuan & reservasi?</strong></p>
                        <a href="contact&info.html">Hubungi Kami &rarr;</a>
                    </div>
                </div>
            </div>
        `;
    }
}

document.addEventListener("DOMContentLoaded", renderGlobalComponents);