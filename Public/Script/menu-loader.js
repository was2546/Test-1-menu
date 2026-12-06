const menuItems = [
    // === MAKANAN ===
    {
        category: "makanan",
        title: "Beef Rendang Spesial",
        subtitle: "Daging sapi empuk dimasak perlahan dengan santan & rempah Minang",
        price: "38k",
        options: ["Original", "Extra Bumbu", "Dine-in / Takeaway"],
        image: "Indonesian Food Recipes _ BEEF RENDANG _ Facebook.jpg"
    },
    {
        category: "makanan",
        title: "Nasi Goreng Hokky",
        subtitle: "Nasi goreng smokey khas resto dengan telur & acar segar",
        price: "25k",
        options: ["Tidak Pedas", "Sedang", "Pedas"],
        image: "Nasi Goreng (Indonesian Fried Rice).jpg"
    },
    {
        category: "makanan",
        title: "Nasi Lemak Komplit",
        subtitle: "Nasi gurih santan, sambal teri kacang, telur & ayam",
        price: "28k",
        options: ["Original", "Extra Sambal"],
        image: "Nasi Lemak_ Malaysian food.jpg"
    },
    {
        category: "makanan",
        title: "Sate Ayam Bumbu Kacang",
        subtitle: "10 tusuk sate ayam bakar arang dengan saus kacang kental",
        price: "27k",
        options: ["Lontong", "Nasi Putih", "Pedas"],
        image: "Sate Ayam & Bumbu Kacang _ Resepkoki_co _ Resep….jpg"
    },
    {
        category: "makanan",
        title: "Soto Ayam Banjar",
        subtitle: "Kuah kaldu ayam bening berempah kayu manis, perkedel & ketupat",
        price: "24k",
        options: ["Hot", "Tanpa Seledri", "Extra Perkedel"],
        image: "Soto Ayam Banjar.jpg"
    },
    {
        category: "makanan",
        title: "Gado-Gado Siram",
        subtitle: "Sayuran segar rebus, tahu tempe, telur & saus kacang medok",
        price: "22k",
        options: ["Tidak Pedas", "Sedang", "Pedas"],
        image: "Gado Gado ( vegetable salad with egg).jpg"
    },
    {
        category: "makanan",
        title: "Nasi Bakar Kemangi",
        subtitle: "Nasi berbumbu daun kemangi & isian ayam suwir dibakar daun pisang",
        price: "23k",
        options: ["Hot", "Original", "Pedas"],
        image: "Nasi Bakar.jpg"
    },
    {
        category: "makanan",
        title: "Arem-Arem Nusantara",
        subtitle: "Lontong isi sayur & daging gurih berbalut daun pisang",
        price: "12k",
        options: ["Original", "2 Pcs", "Box isi 5"],
        image: "Arem-arem.jpg"
    },
    {
        category: "makanan",
        title: "Rusto Kitchen Platter",
        subtitle: "Hidangan panggang rempah khas dapur pilihan",
        price: "35k",
        options: ["Original", "Pedas", "Tanpa Sambal"],
        image: "Rusto Kitchen Food Photography (@rustokitchen) •….jpg"
    },
    {
        category: "makanan",
        title: "Saigon Street Bowl",
        subtitle: "Sajian mi & rempah segar ala Ho Chi Minh City",
        price: "30k",
        options: ["Hot", "Non-Spicy", "Spicy"],
        image: "Thành Đạt - Food Photographer in Ho Chi Minh City, Vietnam.jpg"
    },
    {
        category: "makanan",
        title: "Chef's Signature Dish",
        subtitle: "Menu spesial harian dengan bahan musiman terbaik",
        price: "32k",
        options: ["Dine-in", "Takeaway"],
        image: "905434700106132490.jpg"
    },
    {
        category: "makanan",
        title: "Hokky Special House Plate",
        subtitle: "Sajian rekomendasi utama Hokky Resto",
        price: "34k",
        options: ["Original", "Pedas"],
        image: "1112037333004332480.jpg"
    },

    // === MINUMAN ===
    {
        category: "minuman",
        title: "Es Kopi Gula Aren",
        subtitle: "Espresso house blend, susu segar & gula aren organik",
        price: "18k",
        options: ["Cold", "Less Sugar", "Zero Sugar"],
        image: "Resep Es Kopi Gula Aren Dan Resep Es Dawet Minuman Dingin.jpg"
    },
    {
        category: "minuman",
        title: "Wedang Jahe Serai",
        subtitle: "Seduhan jahe emprit bakar, serai wangi & gula batu",
        price: "15k",
        options: ["Hot", "Zero Sugar", "Less Sugar"],
        image: "Wedang jahe serai.jpg"
    },
    {
        category: "minuman",
        title: "Jamu Beras Kencur",
        subtitle: "Racikan tradisional beras sangrai, kencur segar & gula merah",
        price: "15k",
        options: ["Cold", "Hot", "Less Sugar"],
        image: "jamu beras kencur 🍹.jpg"
    },
    {
        category: "minuman",
        title: "Sài Gòn Iced Coffee",
        subtitle: "Kopi robusta khas Vietnam dengan krimer kental manis",
        price: "20k",
        options: ["Cold", "Hot", "Less Sweet"],
        image: "Vi Ê - Sài Gòn Drink.jpg"
    },
    {
        category: "minuman",
        title: "Es Teh Tarik Nusantara",
        subtitle: "Teh hitam pekat dengan busa susu lembut",
        price: "15k",
        options: ["Cold", "Hot", "Less Sugar"],
        image: "One of the most common drinks served in Indonesian….jpg"
    },
    {
        category: "minuman",
        title: "Wedang Cengkeh Rempah",
        subtitle: "Seduhan hangat cengkeh pilihan & kayu manis aromatik",
        price: "16k",
        options: ["Hot", "Zero Sugar", "Less Sugar"],
        image: "Vast Benefits of Cloves_ Possible Alternative to Dental Anesthetics_.jpg"
    },

    // === DESERT ===
    {
        category: "desert",
        title: "Asian Sweet Dessert Platter",
        subtitle: "Aneka kudapan manis tradisional Asia pilihan",
        price: "22k",
        options: ["Cold", "Original", "Extra Santan"],
        image: "44 Top Asian Desserts You Need to Experience.jpg"
    },
    {
        category: "desert",
        title: "Hokky Sweet Treat",
        subtitle: "Penutup manis spesial penyegar setelah bersantap",
        price: "19k",
        options: ["Cold", "Less Sweet"],
        image: "download.jpg"
    }
];

function createMenuPanel(item) {
    const panel = document.createElement("div");
    panel.className = "menu-panel";
    panel.dataset.category = item.category;

    const imageBox = document.createElement("div");
    imageBox.className = "image";

    const img = document.createElement("img");
    img.src = `Public/img/${encodeURIComponent(item.image)}`;
    img.alt = item.title;
    img.loading = "lazy";

    img.onerror = function () {
        this.style.display = "none";
        const fallback = document.createElement("div");
        fallback.style.cssText =
            "height:100%;display:flex;align-items:center;justify-content:center;color:#a8a399;font-size:0.8rem;padding:1rem;text-align:center;";
        fallback.textContent = `Gambar: ${item.image}`;
        imageBox.appendChild(fallback);
    };

    imageBox.appendChild(img);

    const infoBox = document.createElement("div");
    infoBox.className = "info";

    const titleEl = document.createElement("div");
    titleEl.className = "title";
    titleEl.textContent = item.title;

    const descBox = document.createElement("div");
    descBox.className = "description";

    const table = document.createElement("table");

    const trName = document.createElement("tr");
    const thName = document.createElement("th");
    thName.className = "menu-name";
    thName.colSpan = 2;
    thName.textContent = item.subtitle;
    trName.appendChild(thName);

    const trMeta = document.createElement("tr");
    const tdPrice = document.createElement("td");
    tdPrice.className = "menu-price";
    tdPrice.textContent = item.price;

    const tdOptions = document.createElement("td");
    tdOptions.className = "menu-options";
    item.options.forEach((opt) => {
        const pill = document.createElement("span");
        pill.className = "option-pill";
        pill.textContent = opt;
        tdOptions.appendChild(pill);
    });

    trMeta.appendChild(tdPrice);
    trMeta.appendChild(tdOptions);

    table.appendChild(trName);
    table.appendChild(trMeta);
    descBox.appendChild(table);

    infoBox.appendChild(titleEl);
    infoBox.appendChild(descBox);

    panel.appendChild(imageBox);
    panel.appendChild(infoBox);

    return panel;
}

function renderMenuPanels(filter = "all") {
    const gridContainer = document.getElementById("menu-grid");
    if (!gridContainer) return;

    gridContainer.innerHTML = "";
    const filtered =
        filter === "all"
            ? menuItems
            : menuItems.filter((item) => item.category === filter);

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => {
        fragment.appendChild(createMenuPanel(item));
    });
    gridContainer.appendChild(fragment);

    // Update status aktif pada tombol filter halaman & link navbar
    document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    document.querySelectorAll(".site-navbar .center a").forEach((link) => {
        link.classList.toggle("active", link.dataset.navFilter === filter);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("kategori") || "all";
    renderMenuPanels(initialCategory);

    // Filter langsung tanpa reload jika sudah berada di menupage.html
    document.addEventListener("click", (e) => {
        const filterTrigger = e.target.closest("[data-filter], .site-navbar .center a");
        if (!filterTrigger) return;

        const targetCat = filterTrigger.dataset.filter || filterTrigger.dataset.navFilter;
        if (targetCat && document.getElementById("menu-grid")) {
            e.preventDefault();
            const url = new URL(window.location);
            url.searchParams.set("kategori", targetCat);
            window.history.pushState({}, "", url);
            renderMenuPanels(targetCat);
        }
    });
});