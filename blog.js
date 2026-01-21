// --- Blog Verileri ---
const blogPosts = [
    {
        id: 1,
        title: "Klasik Kemerli Trençkot",
        image: "img/readmore2.jpeg",
        date: "13/01",
        // 'short': İlk başta görünen kısım
        // 'more': Butona basınca açılacak gizli kısım
        short: "Trençkot, klasik çizgileri modern detaylarla buluşturan zarif tasarımıyla her tarzın vazgeçilmez parçalarından biridir. Suya ve rüzgâra dayanıklı yapısı, mevsim geçişlerinde hem koruyucu hem de konforlu bir kullanım sunarken...",
        more: " bel kemeri ve ince dokulu kumaşı silueti daha şık bir görünüme kavuşturur. Hem günlük kombinlerde hem de özel günlerde kolayca uyum sağlayan trençkot, gardırobunuzda uzun yıllar kullanabileceğiniz zamansız bir şıklık vaat eder. Bej, haki ve siyah gibi klasik renklerin yanı sıra bu sezon pastel tonlar da oldukça moda."
    },
    {
        id: 2,
        title: "Pamuklu Jarse Fermuarlı Kapüşonlu",
        image: "img/readmore3.jpg",
        date: "03/12",
        short: "Pamuklu jarse fermuarlı kapüşonlu, yumuşak dokusu sayesinde gün boyu rahatlık sunarken modern kesimiyle tarzınızı tamamlar. Hafif yapısı ve nefes alan kumaşı sayesinde...",
        more: " hem günlük kullanımda hem de spor aktivitelerinde ideal bir seçenektir. Doğal pamuk ipliğinden üretildiği için cildiniz nefes alır ve terleme yapmaz. Fermuar detayları paslanmaz metalden üretilmiş olup uzun ömürlüdür."
    },
    {
        id: 3,
        title: "Sırtı Açık Pullu Elbise",
        image: "img/readmore4.jpg",
        date: "08/11",
        short: "Sırtı açık pullu elbise, zarafet ve ışıltıyı bir araya getiren etkileyici tasarımıyla özel davetlerin favori parçalarından biridir. Elbisenin tamamına işlenen parlak pullar...",
        more: " hareket ettikçe ışığı yansıtarak büyüleyici bir görünüm oluşturur. Derin sırt dekoltesi feminen bir şıklık sunarken, vücuda oturan kesimi silueti zarifçe ortaya çıkarır. İç astarı sayesinde cildinizi rahatsız etmez."
    },
    {
        id: 4,
        title: "Orta Bel Pileli Wide Leg Pantolon",
        image: "img/readmore5.jpg",
        date: "15/10",
        short: "Orta bel pileli wide leg pantolon, rahat kesimi ve şık duruşuyla modern stilin en zarif parçalarından biridir. Bel kısmındaki pile detayları hem hareket özgürlüğü sağlar...",
        more: " hem de pantolona sofistike bir görünüm kazandırır. Geniş paça yapısı sayesinde vücudu dengeli bir siluetle öne çıkaran bu model, hem günlük kombinlerde hem de ofis şıklığında kolayca kullanılabilir."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    
    const blogContainer = document.getElementById('blog');

    // Kartları Oluştur
    if (blogContainer) {
        const blogHTML = blogPosts.map(post => `
            <div class="blog-box">
                <div class="blog-img">
                    <img src="${post.image}" alt="${post.title}">
                </div>
                <div class="blog-details">
                    <h4>${post.title}</h4>
                    <p>
                        ${post.short}
                        <span id="dots-${post.id}">...</span>
                        <span id="more-${post.id}" style="display: none;">${post.more}</span>
                    </p>
                    <a href="javascript:void(0);" onclick="toggleText(${post.id}, this)" id="btn-${post.id}">DEVAMINI OKU</a>
                </div>
                <h1>${post.date}</h1>
            </div>
        `).join('');
        
        blogContainer.innerHTML = blogHTML;
    }

    // Mobil Menü (Header) Kodları
    const bar = document.getElementById('bar');
    const close = document.getElementById('close');
    const nav = document.getElementById('navbar');

    if (bar) { bar.addEventListener('click', () => nav.classList.add('active')); }
    if (close) { close.addEventListener('click', () => nav.classList.remove('active')); }
});

// --- Yazıyı Uzatıp Kısaltan Fonksiyon ---
function toggleText(id, btn) {
    const dots = document.getElementById(`dots-${id}`);
    const moreText = document.getElementById(`more-${id}`);
    
    if (dots.style.display === "none") {
        // Şu an açık, kapatıyoruz
        dots.style.display = "inline";
        btn.innerHTML = "DEVAMINI OKU";
        moreText.style.display = "none";
    } else {
        // Şu an kapalı, açıyoruz (uzatıyoruz)
        dots.style.display = "none";
        btn.innerHTML = "DARALT"; // Buton yazısı değişir
        moreText.style.display = "inline";
    }
}