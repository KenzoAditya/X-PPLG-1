// === FUNGSI BUKA-TUTUP ALBUM/FOLDER ===
function toggleAlbum(albumId) {
    const grid = document.getElementById(albumId);
    const card = grid.previousElementSibling; // Mengambil elemen kotak folder di atasnya

    // Cek apakah album sedang tertutup
    if (grid.style.display === "none" || grid.style.display === "") {
        grid.style.display = "grid"; // Buka album (munculkan foto)
        card.classList.add("open");  // Putar ikon panah ke bawah
    } else {
        grid.style.display = "none"; // Tutup album (sembunyikan foto)
        card.classList.remove("open"); // Kembalikan arah panah ke kanan
    }
}

document.addEventListener('DOMContentLoaded', () => {

    // === 1. CAROUSEL HOME (GALERI PUTAR DI BERANDA) ===
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        let classes = ['pos-1', 'pos-2', 'pos-3', 'pos-4', 'pos-5'];
        setInterval(() => {
            let lastClass = classes.pop();
            classes.unshift(lastClass);
            galleryItems.forEach((item, index) => {
                item.className = 'gallery-item ' + classes[index];
            });
        }, 3000);
    }

    // === 2. FULLSCREEN FOTO (SAAT POLAROID DIKLIK) ===
    const mainArea = document.getElementById('mainArea');
    
    if (mainArea) {
        const fullscreenModal = document.getElementById("imageModal");
        const fullscreenImg = document.getElementById("imgFull");
        const captionText = document.getElementById("caption");

        mainArea.addEventListener('click', (e) => {
            // Jika foto diklik -> Layar Penuh
            if (e.target.tagName === 'IMG' && e.target.closest('.polaroid-card')) {
                fullscreenModal.style.display = "block";
                fullscreenImg.src = e.target.src;
                
                const polaroidCard = e.target.closest('.polaroid-card');
                captionText.innerText = polaroidCard.querySelector('.polaroid-caption').innerText;
            }
        });

        // Tutup Layar Penuh saat background hitam diklik
        window.addEventListener('click', (e) => {
            if (e.target === fullscreenModal) {
                fullscreenModal.style.display = "none";
            }
        });
    }

});


// =========================================
// ======= FUNGSI POP-UP NEWS FULL ========
// =========================================

function openNewsModal(cardElement) {
    // 1. Ambil target pop-up dan isinya
    const modal = document.getElementById("newsModal");
    const modalTitle = document.getElementById("modalNewsTitle");
    const modalDesc = document.getElementById("modalNewsDesc");
    const modalBadge = document.getElementById("modalNewsBadge");
    const modalDate = document.getElementById("modalNewsDate");
    const modalIconBox = document.getElementById("modalNewsIconBox");

    // 2. Baca isi dari berita yang baru saja diklik
    const titleText = cardElement.querySelector(".news-title").innerText;
    const descText = cardElement.querySelector(".news-desc").innerText;
    const dateHtml = cardElement.querySelector(".news-date").innerHTML;
    
    const badgeElement = cardElement.querySelector(".news-badge");
    const iconElement = cardElement.querySelector(".news-icon-box");

    // 3. Masukkan hasil bacaan ke dalam pop-up
    modalTitle.innerText = titleText;
    modalDesc.innerText = descText;
    modalDate.innerHTML = dateHtml;
    
    modalBadge.innerText = badgeElement.innerText;
    modalBadge.className = badgeElement.className; // Otomatis menyesuaikan warna biru/oranye
    
    modalIconBox.className = iconElement.className; // Otomatis menyesuaikan warna ikon

    // 4. Munculkan pop-up!
    modal.style.display = "flex";
}

function closeNewsModal() {
    // Sembunyikan pop-up saat tombol silang (X) dipencet
    document.getElementById("newsModal").style.display = "none";
}

// Fitur tambahan: Tutup pop-up kalau klik area gelap di luar kotak putih
window.addEventListener("click", function(event) {
    const modal = document.getElementById("newsModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// =========================================
// ======= SISTEM JADWAL KELAS DINAMIS =====
// =========================================

// 1. DATA JADWAL (Sudah Dipecah Subject & Teacher)
const scheduleDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Jadwal Senin (Upacara / Normal)
function getMondayLessons() {
    if (isUpacaraMode) {
        return [
            { time: '07:00 - 07.50', subject: 'Upacara Bendera', teacher: 'Seluruh Siswa' },
            { time: '07:50 - 08.30', subject: 'KKA', teacher: 'Joesti' },
            { time: '08:30 - 09:10', subject: 'Dasar Program Keahlian', teacher: 'Joesti' },
            { time: '09:10 - 09:50', subject: 'Dasar Program Keahlian', teacher: 'Joesti' },
            { time: '09:50 - 10:05', subject: 'Istirahat', teacher: '-' },
            { time: '10:05 - 10:45', subject: 'Dasar Program Keahlian', teacher: 'Joesti' },
            { time: '10:45 - 11:25', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
            { time: '11:25 - 12:05', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
            { time: '12:05 - 12:50', subject: 'Istirahat', teacher: '-' },
            { time: '12:50 - 13:30', subject: 'IPAS', teacher: 'Rohmat' },
            { time: '13:30 - 14:10', subject: 'IPAS', teacher: 'Rohmat' },
            { time: '14:10 - 14:50', subject: 'BING', teacher: 'Luthfi' },
            { time: '14:50 - 15:30', subject: 'BING', teacher: 'Luthfi' }
        ];
    }
    return [
        { time: '07:00 - 07:45', subject: 'KKA', teacher: 'Joesti' },
        { time: '07:45 - 08:30', subject: 'KKA', teacher: 'Joesti' },
        { time: '08:30 - 09:15', subject: 'Dasar Program Keahlian', teacher: 'Joesti' },
        { time: '09:15 - 10:00', subject: 'Dasar Program Keahlian', teacher: 'Joesti' },
        { time: '10:00 - 10:15', subject: 'Istirahat', teacher: '-' },
        { time: '10:15 - 11:00', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
        { time: '11:00 - 11:45', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
        { time: '11:45 - 12:30', subject: 'Istirahat', teacher: '-' },
        { time: '12:30 - 13:15', subject: 'IPAS', teacher: 'Rohmat' },
        { time: '13:15 - 14:00', subject: 'IPAS', teacher: 'Rohmat' },
        { time: '14:00 - 14:45', subject: 'BING', teacher: 'Luthfi' },
        { time: '14:45 - 15:30', subject: 'BING', teacher: 'Luthfi' }
    ];
}

// Jadwal Jumat (Bakti Kampus / Normal)
function getFridayLessons() {
    if (isBaktiKampusMode) {
        return [
            { time: '07:00 - 07:40', subject: 'Bakti Kampus', teacher: 'Seluruh Siswa' },
            { time: '07:40 - 08:25', subject: 'Seni', teacher: 'Eny' },
            { time: '08:25 - 09:05', subject: 'Seni', teacher: 'Eny' },
            { time: '09:05 - 09:45', subject: 'PKN', teacher: 'Sadar' },
            { time: '09:45 - 10:25', subject: 'PKN', teacher: 'Sadar' },
            { time: '10:25 - 11:05', subject: 'Matematika', teacher: 'Windi' },
            { time: '11:05 - 11:45', subject: 'Matematika', teacher: 'Windi' },
            { time: '11:45 - 12:40', subject: 'Istirahat', teacher: '-' },
            { time: '12:40 - 13:20', subject: 'JAWA', teacher: 'Pujo' },
            { time: '13:20 - 14:00', subject: 'JAWA', teacher: 'Pujo' }
        ];
    }
    return [
        { time: '07:00 - 07:45', subject: 'Seni', teacher: 'Eny' },
        { time: '07:45 - 08:30', subject: 'Seni', teacher: 'Eny' },
        { time: '08:30 - 09:15', subject: 'PKN', teacher: 'Sadar' },
        { time: '09:15 - 10:00', subject: 'PKN', teacher: 'Sadar' },
        { time: '10:00 - 10:15', subject: 'Istirahat', teacher: '-' },
        { time: '10:15 - 11:00', subject: 'Matematika', teacher: 'Windi' },
        { time: '11:00 - 11:45', subject: 'Matematika', teacher: 'Windi' },
        { time: '11:45 - 12:30', subject: 'Istirahat', teacher: '-' },
        { time: '12:30 - 13:15', subject: 'JAWA', teacher: 'Pujo' },
        { time: '13:15 - 14:00', subject: 'JAWA', teacher: 'Pujo' }
    ];
}

// Data Mapel Selasa, Rabu, Kamis
const lessonSchedule = {
    'Tuesday': [
        { time: '07:00 - 07:45', subject: 'IPAS', teacher: 'Rohmat' },
        { time: '07:45 - 08:30', subject: 'IPAS', teacher: 'Rohmat' },
        { time: '08:30 - 09:15', subject: 'Matematika', teacher: 'Windi' },
        { time: '09:15 - 10:00', subject: 'Matematika', teacher: 'Windi' },
        { time: '10:00 - 10:15', subject: 'Istirahat', teacher: '-' },
        { time: '10:15 - 11:00', subject: 'Dasar Program Keahlian', teacher: 'Hari' },
        { time: '11:00 - 11:45', subject: 'Dasar Program Keahlian', teacher: 'Hari' },
        { time: '11:45 - 12:30', subject: 'Dasar Program Keahlian', teacher: 'Hari' },
        { time: '12:30 - 13:15', subject: 'Istirahat', teacher: '-' },
        { time: '13:15 - 14:00', subject: 'Informatika', teacher: 'Hari' },
        { time: '14:00 - 14:45', subject: 'Informatika', teacher: 'Hari' },
        { time: '14:45 - 15:30', subject: 'Informatika', teacher: 'Hari' }
    ],
    'Wednesday': [
        { time: '07:00 - 07:45', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
        { time: '07:45 - 08:30', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
        { time: '08:30 - 09:15', subject: 'Dasar Program Keahlian', teacher: 'Agus' },
        { time: '09:15 - 10:00', subject: 'BK', teacher: 'Yola' },
        { time: '10:00 - 10:15', subject: 'Istirahat', teacher: '-' },
        { time: '10:15 - 11:00', subject: 'INDO', teacher: 'Kismi' },
        { time: '11:00 - 11:45', subject: 'INDO', teacher: 'Kismi' },
        { time: '11:45 - 12:30', subject: 'Istirahat', teacher: '-' },
        { time: '12:30 - 13:15', subject: 'Sejarah', teacher: 'Mona' },
        { time: '13:15 - 14:00', subject: 'Sejarah', teacher: 'Mona' },
        { time: '14:00 - 14:45', subject: 'BING', teacher: 'Luthfi' },
        { time: '14:45 - 15:30', subject: 'BING', teacher: 'Luthfi' }
    ],
    'Thursday': [
        { time: '07:00 - 07:45', subject: 'INDO', teacher: 'Kismi' },
        { time: '07:45 - 08:30', subject: 'INDO', teacher: 'Kismi' },
        { time: '08:30 - 09:15', subject: 'Olahraga', teacher: 'Bambang' },
        { time: '09:15 - 10:00', subject: 'Olahraga', teacher: 'Bambang' },
        { time: '10:00 - 10:15', subject: 'Istirahat', teacher: '-' },
        { time: '10:15 - 11:00', subject: 'Olahraga', teacher: 'Bambang' },
        { time: '11:00 - 11:45', subject: 'IPAS', teacher: 'Rahmat' },
        { time: '11:45 - 12:30', subject: 'Istirahat', teacher: '-' },
        { time: '12:30 - 13:15', subject: 'IPAS', teacher: 'Rahmat' },
        { time: '13:15 - 14:00', subject: 'PAI', teacher: 'Atif' },
        { time: '14:00 - 14:45', subject: 'PAI', teacher: 'Atif' },
        { time: '14:45 - 15:30', subject: 'PAI', teacher: 'Atif' }
    ]
};

// Data Anggota Piket
const piketSchedule = {
    'Monday': { pj: 'Kenzo', members: ['Rio', 'Kaisha', 'Zahra', 'Iza', 'Kenzo' , 'Agnes' , 'Khabibi'] },
    'Tuesday': { pj: 'Mentari', members: ['DJ', 'Arindicka', 'Lala', 'Azka', 'Jihan' , 'Faiz' , 'Mentari'] },
    'Wednesday': { pj: 'Afifah', members: ['Acyuta', 'Valine', 'Tasya', 'Shasa', 'Devaldo' , 'Petra' , 'Afifah'] },
    'Thursday': { pj: 'Almay', members: ['Javin', 'Almay', 'Risa', 'Adel', 'Zaenal' , 'Ivan' , 'Fathir'] },
    'Friday': { pj: 'Ananda', members: ['Nayla', 'Arista', 'Ananda', 'Kean', 'Cahaya' , 'Farhan' , 'Laras'] },
};

// Data Anggota MBG
const mbgSchedule = {
    1: { Monday: ['Rio (Cowo)', 'Ivan (Cowo)', 'Kean (Cowo)', 'Zaenal (Cowo)'], Tuesday: ['Khabibi (Cowo)', 'Arindicka (Cowo)', 'Arsyam (Cowo)', 'Farhan (Cowo)'], Wednesday: ['Azka (Cowo)', 'Faiz (Cowo)', 'Devaldo (Cowo)', 'Acyuta (Cowo)'], Thursday: ['Zahra (Cewe)', 'Valine (Cewe)', 'Kenzo (Cowo)', 'Fathir (Cowo)'], Friday: ['Lala (Cewe)', 'Tasya (Cewe)', 'Mentari (Cewe)', 'Risa (Cewe)'] },
    2: { Monday: ['Rio (Cowo)', 'Ivan (Cowo)', 'Kean (Cowo)', 'Zaenal (Cowo)'], Tuesday: ['Khabibi (Cowo)', 'Arindicka (Cowo)', 'Arsyam (Cowo)', 'Farhan (Cowo)'], Wednesday: ['Azka (Cowo)', 'Faiz (Cowo)', 'Devaldo (Cowo)', 'Acyuta (Cowo)'], Thursday: ['Shasa (Cewe)', 'Petra (Cewe)', 'Kenzo (Cowo)', 'Fathir (Cowo)'], Friday: ['Nayla (Cewe)', 'Laras (Cewe)', 'Kaisha (Cewe)', 'Jihan (Cewe)'] },
    3: { Monday: ['Rio (Cowo)', 'Ivan (Cowo)', 'Kean (Cowo)', 'Zaenal (Cowo)'], Tuesday: ['Khabibi (Cowo)', 'Arindicka (Cowo)', 'Arsyam (Cowo)', 'Farhan (Cowo)'], Wednesday: ['Azka (Cowo)', 'Faiz (Cowo)', 'Devaldo (Cowo)', 'Acyuta (Cowo)'], Thursday: ['Iza (Cewe)', 'DJ (Cewe)', 'Kenzo (Cowo)', 'Fathir (Cowo)'], Friday: ['Cahaya (Cewe)', 'Arista (Cewe)', 'Ananda (Cewe)', 'Almay (Cewe)'] },
    4: { Monday: ['Rio (Cowo)', 'Ivan (Cowo)', 'Kean (Cowo)', 'Zaenal (Cowo)'], Tuesday: ['Khabibi (Cowo)', 'Arindicka (Cowo)', 'Arsyam (Cowo)', 'Farhan (Cowo)'], Wednesday: ['Azka (Cowo)', 'Faiz (Cowo)', 'Devaldo (Cowo)', 'Acyuta (Cowo)'], Thursday: ['Javin (Cewe)', 'Agnes (Cewe)', 'Kenzo (Cowo)', 'Fathir (Cowo)'], Friday: ['Afifah (Cewe)', 'Adel (Cewe)', 'Zahra (Cewe)', 'Valine (Cewe)'] }
};

// 2. STATE VARIABEL
let activeScheduleTab = 'lessons';
let activeMbgWeek = 1;
let isUpacaraMode = false;
let isBaktiKampusMode = false;

// 3. FUNGSI UNTUK MENGGAMBAR GRID JADWAL
function renderScheduleGrid() {
    const grid = document.getElementById('scheduleGrid');
    if (!grid) return; 

    grid.innerHTML = ''; 

    scheduleDays.forEach(day => {
        let cardHTML = `
            <div class="schedule-card">
                <h3 class="schedule-day-title">
                    ${day} 
                    <span class="material-symbols-outlined">calendar_today</span>
                </h3>
                <div class="schedule-content">
        `;

        if (activeScheduleTab === 'lessons') {
            let currentLessons = [];
            if (day === 'Monday') currentLessons = getMondayLessons();
            else if (day === 'Friday') currentLessons = getFridayLessons();
            else currentLessons = lessonSchedule[day];
            
            currentLessons.forEach(item => {
                // Jangan kasih ikon orang kalau ini jadwal istirahat
                let teacherDisplay = item.teacher === '-' ? '' : `<span class="material-symbols-outlined">person</span> ${item.teacher}`;
                
                cardHTML += `
                    <div class="lesson-item">
                        <div class="lesson-time"><span class="material-symbols-outlined">schedule</span> ${item.time}</div>
                        <div class="lesson-subject">${item.subject}</div>
                        <div class="lesson-teacher">${teacherDisplay}</div>
                    </div>
                `;
            });
        } 
        else if (activeScheduleTab === 'piket') {
            const data = piketSchedule[day];
            cardHTML += `
                <div class="piket-pj">
                    <div class="piket-label">PERSON IN CHARGE:</div>
                    <div class="piket-name">${data.pj}</div>
                </div>
                <div class="piket-members-title">MEMBERS:</div>
            `;
            data.members.forEach(member => {
                cardHTML += `<div class="piket-member"><div class="dot-piket"></div> ${member}</div>`;
            });
        } 
        else if (activeScheduleTab === 'mbg') {
            const members = mbgSchedule[activeMbgWeek][day];
            cardHTML += `<div class="mbg-title">MBG DUTY:</div>`;
            
            members.forEach(member => {
                let nama = member.split(' (')[0]; 
                let dotClass = member.includes('Cewe') ? 'dot-mbg-cewe' : 'dot-mbg-cowo';
                cardHTML += `<div class="mbg-member"><div class="${dotClass}"></div> ${nama}</div>`;
            });
            cardHTML += `<div class="mbg-tag">GO GO MBG!!!</div>`;
        }

        cardHTML += `</div></div>`; 
        grid.innerHTML += cardHTML; 
    });
}

// 4. FUNGSI GANTI TAB
function changeTab(tabName) {
    activeScheduleTab = tabName;

    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.getElementById('weekSelector').style.display = (tabName === 'mbg') ? 'flex' : 'none';
    document.getElementById('togglesWrapper').style.display = (tabName === 'lessons') ? 'flex' : 'none';

    renderScheduleGrid(); 
}

// 5. FUNGSI GANTI MINGGU MBG
function changeWeek(weekNum) {
    activeMbgWeek = weekNum;
    const weekBtns = document.querySelectorAll('.week-btn');
    weekBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderScheduleGrid(); 
}

// 6. FUNGSI NYALAKAN UPACARA
function toggleUpacara() {
    isUpacaraMode = !isUpacaraMode; 
    const btn = document.getElementById('upacaraBtn');
    const text = document.getElementById('upacaraText');
    
    if (isUpacaraMode) {
        btn.classList.add('active');
        text.innerText = "UPACARA: ON";
    } else {
        btn.classList.remove('active');
        text.innerText = "FLAG CEREMONY?";
    }
    renderScheduleGrid(); 
}

// 7. FUNGSI NYALAKAN BAKTI KAMPUS
function toggleBakti() {
    isBaktiKampusMode = !isBaktiKampusMode; 
    const btn = document.getElementById('baktiBtn');
    const text = document.getElementById('baktiText');
    
    if (isBaktiKampusMode) {
        btn.classList.add('active');
        text.innerText = "BAKTI: ON";
    } else {
        btn.classList.remove('active');
        text.innerText = "BAKTI KAMPUS?";
    }
    renderScheduleGrid(); 
}

// =========================================
// ======= FUNGSI POP-UP NEWS (BIARKAN) ====
// =========================================

function openNewsModal(cardElement) {
    const modal = document.getElementById("newsModal");
    const modalTitle = document.getElementById("modalNewsTitle");
    const modalDesc = document.getElementById("modalNewsDesc");
    const modalBadge = document.getElementById("modalNewsBadge");
    const modalDate = document.getElementById("modalNewsDate");
    const modalIconBox = document.getElementById("modalNewsIconBox");

    const titleText = cardElement.querySelector(".news-title").innerText;
    const descText = cardElement.querySelector(".news-desc").innerText;
    const dateHtml = cardElement.querySelector(".news-date").innerHTML;
    
    const badgeElement = cardElement.querySelector(".news-badge");
    const iconElement = cardElement.querySelector(".news-icon-box");

    modalTitle.innerText = titleText;
    modalDesc.innerText = descText;
    modalDate.innerHTML = dateHtml;
    
    modalBadge.innerText = badgeElement.innerText;
    modalBadge.className = badgeElement.className; 
    modalIconBox.className = iconElement.className; 

    modal.style.display = "flex";
}

function closeNewsModal() {
    document.getElementById("newsModal").style.display = "none";
}

window.addEventListener("click", function(event) {
    const modal = document.getElementById("newsModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById('scheduleGrid')) {
        renderScheduleGrid();
    }
});

// 7. JALANKAN SAAT HALAMAN DIBUKA
document.addEventListener("DOMContentLoaded", function() {
    // Agar tidak error jika fungsi dipanggil di halaman lain
    if (document.getElementById('scheduleGrid')) {
        renderScheduleGrid();
    }
});

// =========================================
// ======= SISTEM RANDOMIZER & WHEEL =======
// =========================================

const INITIAL_STUDENTS = [
    { id: 1, name: 'Azka', gender: 'L' }, 
    { id: 2, name: 'Adel', gender: 'P' }, 
    { id: 3, name: 'Afifah', gender: 'P' }, 
    { id: 4, name: 'Agnesa', gender: 'P' }, 
    { id: 5, name: 'Javin', gender: 'P' }, 
    { id: 6, name: 'Almay', gender: 'P' }, 
    { id: 7, name: 'Ananda', gender: 'P' }, 
    { id: 8, name: 'Arindicka', gender: 'L' }, 
    { id: 9, name: 'Arista', gender: 'P' }, 
    { id: 10, name: 'Cahaya', gender: 'P' }, 
    { id: 11, name: 'DJ', gender: 'P' }, 
    { id: 12, name: 'Devaldo', gender: 'L' }, 
    { id: 13, name: 'Acyuta', gender: 'L' }, 
    { id: 14, name: 'Farhan', gender: 'L' },
    { id: 15, name: 'Fathir', gender: 'L' }, 
    { id: 16, name: 'Iza', gender: 'P' }, 
    { id: 17, name: 'Rio', gender: 'L' }, 
    { id: 18, name: 'Ivan', gender: 'L' }, 
    { id: 19, name: 'Jihan', gender: 'P' }, 
    { id: 20, name: 'Kaisha', gender: 'P' }, 
    { id: 21, name: 'Kean', gender: 'L' }, 
    { id: 22, name: 'Kenzo', gender: 'L' }, 
    { id: 23, name: 'Khabibi', gender: 'L' }, 
    { id: 24, name: 'Faiz', gender: 'L' }, 
    { id: 25, name: 'Laras', gender: 'P' }, 
    { id: 26, name: 'Nayla', gender: 'P' }, 
    { id: 27, name: 'Petra', gender: 'P' }, 
    { id: 28, name: 'Shasa', gender: 'P' }, 
    { id: 29, name: 'Arsyam', gender: 'L' }, 
    { id: 30, name: 'Risa', gender: 'P' }, 
    { id: 31, name: 'Mentari', gender: 'P' }, 
    { id: 32, name: 'Tasya', gender: 'P' }, 
    { id: 33, name: 'Lala', gender: 'P' }, 
    { id: 34, name: 'Valine', gender: 'P' }, 
    { id: 35, name: 'Zaenal', gender: 'L' }, 
    { id: 36, name: 'Zahra', gender: 'P' }
];

let randomizerLogicMode = 'mixed';
let activePool = [...INITIAL_STUDENTS];
let isSpinning = false;
let currentRotation = 0;

// --- A. BAGIAN KELOMPOK ---

function updateGroupSizeLabel(val) {
    document.getElementById('groupSizeLabel').innerText = val;
}

function setLogicMode(mode) {
    randomizerLogicMode = mode;
    document.getElementById('btnMixed').classList.remove('active');
    document.getElementById('btnSeparated').classList.remove('active');
    
    if(mode === 'mixed') document.getElementById('btnMixed').classList.add('active');
    else document.getElementById('btnSeparated').classList.add('active');
}

function shuffleArray(array) {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function generateGroups() {
    const groupSize = parseInt(document.getElementById('groupSizeInput').value);
    const result = [];
    
    if (randomizerLogicMode === 'mixed') {
        const shuffled = shuffleArray(INITIAL_STUDENTS);
        for (let i = 0; i < shuffled.length; i += groupSize) {
            result.push(shuffled.slice(i, i + groupSize));
        }
    } else {
        const boys = shuffleArray(INITIAL_STUDENTS.filter(s => s.gender === 'L'));
        const girls = shuffleArray(INITIAL_STUDENTS.filter(s => s.gender === 'P'));
        
        for (let i = 0; i < boys.length; i += groupSize) result.push(boys.slice(i, i + groupSize));
        for (let i = 0; i < girls.length; i += groupSize) result.push(girls.slice(i, i + groupSize));
    }

    renderGroups(result);
    document.getElementById('btnResetGroups').style.display = 'block';
}

function renderGroups(groups) {
    const container = document.getElementById('groupsOutput');
    container.innerHTML = '';
    
    groups.forEach((group, idx) => {
        let membersHTML = '';
        group.forEach(s => {
            let dotColor = s.gender === 'P' ? '#fca5a5' : '#93c5fd';
            membersHTML += `
                <div class="member-item">
                    <div style="width: 6px; height: 6px; border-radius: 50%; background-color: ${dotColor}"></div>
                    ${s.name}
                </div>
            `;
        });

        // Delay animasi agar munculnya berurutan
        container.innerHTML += `
            <div class="group-card" style="animation-delay: ${idx * 0.05}s">
                <div class="group-header">
                    <span class="group-title">Group ${idx + 1}</span>
                </div>
                <div class="group-members">${membersHTML}</div>
            </div>
        `;
    });
}

function resetGroups() {
    document.getElementById('groupsOutput').innerHTML = '';
    document.getElementById('btnResetGroups').style.display = 'none';
}

// --- B. BAGIAN RODA PUTAR ---

function drawWheel() {
    const wheel = document.getElementById('spinWheel');
    if (!wheel) return;

    if (activePool.length === 0) {
        wheel.style.background = '#f3f4f6';
        document.getElementById('wheelCenterIcon').innerText = 'group';
        return;
    }

    document.getElementById('wheelCenterIcon').innerText = 'emoji_events';
    const sliceAngle = 360 / activePool.length;
    let gradientParts = [];

    // Warnai roda: Biru (Cowo), Pink (Cewe)
    activePool.forEach((s, i) => {
        let color = s.gender === 'P' ? '#fda4af' : '#93c5fd';
        gradientParts.push(`${color} ${i * sliceAngle}deg ${(i + 1) * sliceAngle}deg`);
    });

    wheel.style.background = `conic-gradient(${gradientParts.join(', ')})`;
    document.getElementById('activePoolCount').innerText = activePool.length;
}

function spinWheel() {
    if (isSpinning || activePool.length === 0) return;
    
    isSpinning = true;
    document.getElementById('btnSpin').disabled = true;
    document.getElementById('btnResetWheel').disabled = true;
    document.getElementById('btnSpin').innerText = 'SPINNING...';
    document.getElementById('winnerDisplay').style.display = 'none';

    // Putar secara acak minimal 5-10 putaran
    const extraSpins = 5 + Math.random() * 5; 
    const randomDegree = Math.random() * 360;
    currentRotation += (extraSpins * 360) + randomDegree;
    
    const wheel = document.getElementById('spinWheel');
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    // Hitung pemenang setelah 4 detik (Sesuai durasi CSS transition)
    setTimeout(() => {
        isSpinning = false;
        document.getElementById('btnSpin').disabled = false;
        document.getElementById('btnResetWheel').disabled = false;
        document.getElementById('btnSpin').innerText = 'SPIN NOW';

        // Hitung sudut mana yang berhenti tepat di jarum penunjuk atas (360 derajat)
        const actualDeg = currentRotation % 360;
        const index = Math.floor(((360 - actualDeg) / 360) * activePool.length) % activePool.length;
        const winner = activePool[index];

        showWinner(winner);

        // Hapus pemenang dari daftar peserta agar tidak terpilih lagi
        activePool = activePool.filter(s => s.id !== winner.id);
        drawWheel(); // Gambar ulang rodanya

    }, 4000);
}

function showWinner(winner) {
    const display = document.getElementById('winnerDisplay');
    document.getElementById('winnerName').innerText = winner.name;
    
    const badge = document.getElementById('winnerGender');
    badge.innerText = winner.gender === 'P' ? 'FEMALE' : 'MALE';
    badge.style.backgroundColor = winner.gender === 'P' ? '#fb7185' : '#60a5fa';

    display.style.display = 'block';
}

function resetWheel() {
    if (isSpinning) return;
    activePool = [...INITIAL_STUDENTS];
    currentRotation = 0;
    
    const wheel = document.getElementById('spinWheel');
    wheel.style.transition = 'none'; // Matikan animasi sementara
    wheel.style.transform = `rotate(0deg)`;
    
    // Paksa browser membaca perubahan agar transisi nyala lagi saat diputar
    setTimeout(() => { wheel.style.transition = 'transform 4s cubic-bezier(0.1, 0.7, 0.1, 1)'; }, 50);

    document.getElementById('winnerDisplay').style.display = 'none';
    drawWheel();
}

// Inisialisasi awal Roda saat halaman dibuka
document.addEventListener("DOMContentLoaded", function() {
    if(document.getElementById('spinWheel')) {
        drawWheel();
    }
});

// =========================================
// ======= HALAMAN ANGGOTA KELAS (ABOUT) ===
// =========================================

// Data Siswa + Jabatan 
const classMembersData = [
    { id: 1, name: 'Azka', gender: 'L', role: 'Seksi Keamanan' }, 
    { id: 2, name: 'Adel', gender: 'P', role: 'Student' }, 
    { id: 3, name: 'Afifah', gender: 'P', role: 'Student' }, 
    { id: 4, name: 'Agnesa', gender: 'P', role: 'Student' }, 
    { id: 5, name: 'Javin', gender: 'P', role: 'Bendahara 1' }, 
    { id: 6, name: 'Almay', gender: 'P', role: 'Student' }, 
    { id: 7, name: 'Ananda', gender: 'P', role: 'Seksi Kebersihan 1' }, 
    { id: 8, name: 'Arindicka', gender: 'L', role: 'Student' }, 
    { id: 9, name: 'Arista', gender: 'P', role: 'Student' }, 
    { id: 10, name: 'Cahaya', gender: 'P', role: 'Student' }, 
    { id: 11, name: 'DJ', gender: 'P', role: 'Sekretaris 2' }, 
    { id: 12, name: 'Devaldo', gender: 'L', role: 'Student' }, 
    { id: 13, name: 'Acyuta', gender: 'L', role: 'Wakil Ketua Kelas' }, 
    { id: 14, name: 'Farhan', gender: 'L', role: 'Student' },
    { id: 15, name: 'Fathir', gender: 'L', role: 'Seksi Keamanan 2' }, 
    { id: 16, name: 'Iza', gender: 'P', role: 'Student' }, 
    { id: 17, name: 'Rio', gender: 'L', role: 'Student' }, 
    { id: 18, name: 'Ivan', gender: 'L', role: 'Student' }, 
    { id: 19, name: 'Jihan', gender: 'P', role: 'Student' }, 
    { id: 20, name: 'Kaisha', gender: 'P', role: 'Ketua Kelas' }, 
    { id: 21, name: 'Kean', gender: 'L', role: 'Student' }, 
    { id: 22, name: 'Kenzo', gender: 'L', role: 'Student' }, 
    { id: 23, name: 'Khabibi', gender: 'L', role: 'Seksi Kebersihan 2' }, 
    { id: 24, name: 'Faiz', gender: 'L', role: 'Student' }, 
    { id: 25, name: 'Laras', gender: 'P', role: 'Bendahara 3' }, 
    { id: 26, name: 'Nayla', gender: 'P', role: 'Student' }, 
    { id: 27, name: 'Petra', gender: 'P', role: 'Student' }, 
    { id: 28, name: 'Shasa', gender: 'P', role: 'Student' }, 
    { id: 29, name: 'Arsyam', gender: 'L', role: 'Student' }, 
    { id: 30, name: 'Risa', gender: 'P', role: 'Bendahara 2' }, 
    { id: 31, name: 'Mentari', gender: 'P', role: 'Student' }, 
    { id: 32, name: 'Tasya', gender: 'P', role: 'Student' }, 
    { id: 33, name: 'Lala', gender: 'P', role: 'Student' }, 
    { id: 34, name: 'Valine', gender: 'P', role: 'Student' }, 
    { id: 35, name: 'Zaenal', gender: 'L', role: 'Student' }, 
    { id: 36, name: 'Zahra', gender: 'P', role: 'Sekretaris 1' }
];

// Fungsi untuk menentukan Emoji berdasarkan Jabatan
function getRoleEmoji(role) {
    if (role.includes('Ketua')) return '👑';
    if (role.includes('Wakil')) return '🥈';
    if (role.includes('Sekretaris')) return '📝';
    if (role.includes('Bendahara')) return '💰';
    if (role.includes('Kebersihan')) return '🧹';
    if (role.includes('Keamanan')) return '🛡️';
    return null;
}

function renderMembersGrid() {
    const grid = document.getElementById('membersGrid');
    if (!grid) return; 

    grid.innerHTML = ''; 
    classMembersData.sort((a, b) => a.id - b.id);

    classMembersData.forEach((student, idx) => {
        const animDelay = (idx % 12) * 0.05; 
        
        // Cek apakah dia punya jabatan khusus
        const emoji = getRoleEmoji(student.role);
        const hasRole = student.role !== 'Student';

        // Tampilan tulisan kecil di bawah nama
        // Jika dia pengurus, tampilkan Jabatannya. Jika bukan, tampilkan "ABSEN X"
        const roleDisplay = hasRole ? student.role : `Student`;
        
        // CSS tambahan untuk pengurus (Pinggiran warna pink)
        const borderClass = hasRole ? 'border-pengurus' : '';
        const avatarClass = hasRole ? 'avatar-pengurus' : '';
        
        // Pasang Emoji di atas kepala kalau dia pengurus
        const emojiHTML = emoji ? `<div class="member-emoji">${emoji}</div>` : '';

        const cardHTML = `
            <div class="member-card ${borderClass}" style="animation-delay: ${animDelay}s">
                ${emojiHTML}
                <div class="member-avatar ${avatarClass}">
                    <span class="material-symbols-outlined">person</span>
                </div>
                <h4 class="member-name">${student.name}</h4>
                <p class="member-role">${roleDisplay}</p>
            </div>
        `;
        
        grid.innerHTML += cardHTML;
    });
}

document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById('membersGrid')) renderMembersGrid();
});