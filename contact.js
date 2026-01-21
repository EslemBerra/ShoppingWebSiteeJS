document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Sayfa yenilenmesini engeller
            
            // Elemanları seç
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            const successMsg = document.getElementById('successMessage');
            
            // Hata mesajlarını temizle
            document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
            successMsg.style.display = 'none';

            let isValid = true;

            // Ad Kontrolü
            if (name.value.trim() === '') {
                document.getElementById('nameError').textContent = 'Ad alanı boş bırakılamaz.';
                isValid = false;
            }

            // Email Kontrolü
            if (email.value.trim() === '' || !email.value.includes('@')) {
                document.getElementById('emailError').textContent = 'Geçerli bir e-posta giriniz.';
                isValid = false;
            }

            // Mesaj Kontrolü
            if (message.value.trim().length < 10) {
                document.getElementById('messageError').textContent = 'Mesajınız en az 10 karakter olmalıdır.';
                isValid = false;
            }

            // Başarılıysa
            if (isValid) {
                // Burada backend'e veri gönderme işlemi yapılabilir
                successMsg.style.display = 'block';
                successMsg.textContent = `Teşekkürler ${name.value}, mesajınız alındı!`;
                contactForm.reset();
                
                // 3 saniye sonra mesajı gizle
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 3000);
            }
        });
    }
});