// Fungsi untuk menampilkan pesan
function showMessage() {
    alert('Selamat! Server Node.js Anda berjalan dengan baik! 🎉');
}

// Animasi smooth scroll untuk navigasi
document.addEventListener('DOMContentLoaded', function() {
    // Menambahkan efek fade-in pada load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Menambahkan animasi hover pada cards
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px) scale(1)';
        });
    });
    
    // Menambahkan efek parallax sederhana
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});

// Fungsi untuk menampilkan waktu
function displayTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID');
    console.log('Waktu sekarang:', timeString);
}

// Jalankan displayTime setiap detik
setInterval(displayTime, 1000);