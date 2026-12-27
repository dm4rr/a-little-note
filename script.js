/* GANTI dengan nomor WhatsApp milik LU.
       Gunakan format internasional Indonesia, contoh: 62812xxxxxxx
       Tanpa tanda +, spasi, atau tanda hubung. */
    const OWNER_WHATSAPP = "6285782664559";

    function goTo(id) {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    /* Reveal sections as the visitor scrolls. */
    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealElements.forEach(element => revealObserver.observe(element));
    } else {
      revealElements.forEach(element => element.classList.add("visible"));
    }


/* =================================
   BACKGROUND MUSIC - MP3
================================= */

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

if (music && musicButton) {

    music.volume = 0.3;

    musicButton.addEventListener("click", async function() {

        if (music.paused) {

            try {

                await music.play();

                musicButton.textContent = "♫ Music is playing";
                musicButton.setAttribute("aria-pressed", "true");

            } catch (error) {

                musicButton.textContent = "♫ Music unavailable";

                console.error("Music error:", error);

            }

        } else {

            music.pause();

            musicButton.textContent = "♫ Play a little music";
            musicButton.setAttribute("aria-pressed", "false");

        }

    });

}


/* =================================
   WHATSAPP + PREFERENCE FORM
================================= */

const preferencesForm =
    document.getElementById("preferencesForm");

if (preferencesForm) {

    preferencesForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Ambil data perkenalan
        const displayName =
            document.getElementById("displayName").value.trim();

        // Mendukung kedua kemungkinan ID pada HTML
        const whatsappInput =
            document.getElementById("contactWhatsapp") ||
            document.getElementById("whatsapp");

        const visitorWhatsapp =
            whatsappInput ? whatsappInput.value.trim() : "";

        const extraNotesInput =
            document.getElementById("extraNotes");

        const extraNotes =
            extraNotesInput ? extraNotesInput.value.trim() : "";

        const status =
            document.getElementById("preferenceStatus") ||
            document.getElementById("formStatus");

        // Nomor WhatsApp tujuan
        const targetNumber = OWNER_WHATSAPP.replace(/\D/g, "");

        // Validasi nomor WhatsApp pemilik website
        if (!/^\d{10,15}$/.test(targetNumber)) {

            status.style.display = "block";

            status.textContent =
                "Nomor WhatsApp tujuan belum diatur.";

            return;

        }

        // Kategori preferensi
        const categories = [
            { name: "🎵 MUSIC", key: "Music" },
            { name: "🍜 FOOD", key: "Food" },
            { name: "🎬 MOVIES", key: "Movies" },
            { name: "🌤️ WEEKEND", key: "Weekend" }
        ];

        // Mengambil pilihan yang dicentang
        function getSelected(category, kind) {

            return Array.from(

                preferencesForm.querySelectorAll(
                    'input[data-category="' + category +
                    '"][data-kind="' + kind + '"]:checked'
                )

            ).map(input => input.value);

        }

        // Susun pesan WhatsApp
        let message = [

            "Hi! Aku sudah mengisi little note kamu. 😊",
            "",
            "===== MY LITTLE INTRODUCTION =====",
            "",
            "Nama: " + (displayName || "Tidak diisi"),
            "WhatsApp: " + (visitorWhatsapp || "Tidak dibagikan"),
            "",
            "===== MY PREFERENCES =====",
            ""

        ];

        let totalAnswers = 0;

        categories.forEach(category => {

            const likes = getSelected(category.key, "Suka");

            const dislikes = getSelected(
                category.key,
                "Kurang suka"
            );

            totalAnswers += likes.length + dislikes.length;

            message.push(category.name);

            message.push(
                "Suka: " +
                (likes.length ? likes.join(", ") : "Belum diisi")
            );

            message.push(
                "Kurang suka: " +
                (dislikes.length ? dislikes.join(", ") : "Belum diisi")
            );

            message.push("");

        });

        // Catatan tambahan
        if (extraNotes) {

            message.push("===== EXTRA NOTES =====");
            message.push(extraNotes);
            message.push("");

        }

        message.push("That's all! Have a nice day! 👋");

        // Validasi isian
        if (
            !displayName &&
            !visitorWhatsapp &&
            totalAnswers === 0 &&
            !extraNotes
        ) {

            status.style.display = "block";

            status.textContent =
                "Isi sedikit perkenalan atau pilih beberapa jawaban terlebih dahulu. 😊";

            return;

        }

        // Buat link WhatsApp
        const whatsappUrl =
            "https://wa.me/" +
            targetNumber +
            "?text=" +
            encodeURIComponent(message.join("\n"));

        // Buka WhatsApp
        const newWindow = window.open(whatsappUrl, "_blank");

        status.style.display = "block";

        if (newWindow) {

            status.textContent =
                "Your answers are ready! Silakan periksa pesan WhatsApp dan kirim jika sudah sesuai. 😊";

        } else {

            status.innerHTML =
                'WhatsApp siap dibuka. ' +
                '<a href="' + whatsappUrl +
                '" target="_blank" rel="noopener noreferrer">' +
                'Klik di sini untuk membuka WhatsApp ↗</a>';

        }

    });

}

    document.getElementById("year").textContent = new Date().getFullYear();

    /* Small floating doodles; disabled for reduced-motion preferences. */
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const doodles = ["✿", "✦", "☆", "·"];
    function createDoodle() {
      const item = document.createElement("span");
      item.className = "falling";
      item.setAttribute("aria-hidden", "true");
      item.textContent = doodles[Math.floor(Math.random() * doodles.length)];
      item.style.left = Math.random() * 100 + "vw";
      item.style.fontSize = (Math.random() * 10 + 12) + "px";
      item.style.color = Math.random() > 0.5 ? "#d9879e" : "#b9a8dd";
      const duration = Math.random() * 4 + 5;
      item.style.animationDuration = duration + "s";
      document.body.appendChild(item);
      window.setTimeout(() => item.remove(), duration * 1000);
    }
    if (!reducedMotion.matches) window.setInterval(createDoodle, 1700);
