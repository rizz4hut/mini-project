let namaLengkap = "Kharisa Adinda Queenadia";
let tagline = "Web Developer";
let emailTujuan = "kharisaqueen@student.upi.edu";

document.addEventListener("DOMContentLoaded", function(){

    // 1. menampilkan teks dinamis ke halaman
    let elNama = document.getElementById("namaSaya");
    let elTagline = document.getElementById("taglineSaya");
    let elHakCipta = document.getElementById("teksHakCipta");
    let elSambutan = document.getElementById("teksSambutan");

    if (elNama) elNama.textContent = namaLengkap;
    if (elTagline) elTagline.textContent = tagline;
    if (elHakCipta) elHakCipta.textContent = "\u00A9 " + new Date().getFullYear() + " " + namaLengkap + ". All rights reserved.";
    if (elSambutan) elSambutan.textContent = "Selamat datang di portofolio saya!";

    // 2. menu navigasi mobile
    let tombolMenu = document.getElementById("tombolMenu");
    let menuNav = document.getElementById("menuNav");

    if (tombolMenu && menuNav){
        tombolMenu.onclick = function(){
            let statusBuka = menuNav.classList.toggle("buka");
            tombolMenu.setAttribute("aria-expanded", statusBuka);
        };

        menuNav.onclick = function(e){
            if (e.target.tagName === "A" || e.target.closest("a")){
                menuNav.classList.remove("buka");
                tombolMenu.setAttribute("aria-expanded", "false");
            }
        };
    }

    // 3. menandakan menu navigasi yang aktif saat di scroll
    let daftarSection = document.querySelectorAll("section");
    let daftarLinkNav = document.querySelectorAll(".nav-link");

    window.onscroll = function(){
        let sectionAktif = "";

        daftarSection.forEach(function (section){
            let posisiAtas = section.offsetTop - 120;
            if (pageYOffset >= posisiAtas){
                sectionAktif = section.getAttribute("id");
            }
        });

        daftarLinkNav.forEach(function (link){
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + sectionAktif) {
                link.classList.add("active");
            }
        });
    };

    // 4. elemen muncul saat di scroll
    let elemenReveal = document.querySelectorAll(".reveal");
    let pengamat = new IntersectionObserver(function (entries){
        entries.forEach(function (entry){
            if (entry.isIntersecting){
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    elemenReveal.forEach(function (el){
        pengamat.observe(el);
    });
});