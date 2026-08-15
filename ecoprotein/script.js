// ========================================
// BIRTHDAY WEBSITE - MAIN SCRIPT
// ========================================

const CONFIG = {
    name: "Ully Monica Br Damanik",
    birthday: "2026-08-17T00:00:00"
};


// ========================================
// HELPERS
// ========================================

const $ = (selector) =>
    document.querySelector(selector);

const $$ = (selector) =>
    Array.from(document.querySelectorAll(selector));

function on(element, event, handler) {

    if (element) {
        element.addEventListener(
            event,
            handler
        );
    }

}


// ========================================
// ELEMENTS
// ========================================

const personName =
    document.getElementById(
        "personName"
    );

const letterName =
    document.getElementById(
        "letterName"
    );

const loader =
    document.getElementById(
        "loader"
    );

const musicButton =
    document.getElementById(
        "musicButton"
    );

const music =
    document.getElementById(
        "birthdayMusic"
    );


// ========================================
// PAGE NAME
// ========================================

if (personName) {

    personName.textContent =
        CONFIG.name;

}


if (letterName) {

    letterName.textContent =
        CONFIG.name;

}


document.title =
    `Happy Birthday, ${CONFIG.name}! 🎂`;


// ========================================
// LOADING SCREEN
// ========================================

function hideLoadingScreen() {

    if (!loader) {
        return;
    }


    loader.classList.add(
        "hide"
    );


    loader.style.opacity =
        "0";


    loader.style.pointerEvents =
        "none";


    setTimeout(() => {

        if (loader) {

            loader.style.display =
                "none";

        }

    }, 600);

}


// Tunggu halaman selesai
window.addEventListener(
    "load",
    () => {

        setTimeout(
            hideLoadingScreen,
            800
        );

    }
);


// Pengaman.
// Loader tidak akan pernah lebih
// dari 3 detik.
setTimeout(
    hideLoadingScreen,
    3000
);


// ========================================
// MOBILE MENU
// ========================================

const menuButton =
    document.getElementById(
        "menuButton"
    );

const navMenu =
    document.querySelector(
        ".nav-menu"
    );


on(
    menuButton,
    "click",
    () => {

        if (navMenu) {

            navMenu.classList.toggle(
                "active"
            );

        }

    }
);


// Tutup menu setelah memilih menu
$$(".nav-menu a").forEach(
    link => {

        on(
            link,
            "click",
            () => {

                if (navMenu) {

                    navMenu.classList.remove(
                        "active"
                    );

                }

            }
        );

    }
);


// ========================================
// COUNTDOWN
// ========================================

function getNextBirthday() {

    const original =
        new Date(
            CONFIG.birthday
        );

    const now =
        new Date();


    let target =
        new Date(
            original
        );


    if (
        target.getTime() <=
        now.getTime()
    ) {

        target.setFullYear(
            now.getFullYear() + 1
        );

    }


    return target;

}


function updateCountdown() {

    const target =
        getNextBirthday()
            .getTime();


    const now =
        Date.now();


    const difference =
        Math.max(
            0,
            target - now
        );


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60 * 24)
            )
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60)
            )
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (
                difference %
                (1000 * 60)
            )
            /
            1000
        );


    const daysEl =
        document.getElementById(
            "days"
        );

    const hoursEl =
        document.getElementById(
            "hours"
        );

    const minutesEl =
        document.getElementById(
            "minutes"
        );

    const secondsEl =
        document.getElementById(
            "seconds"
        );


    if (daysEl) {

        daysEl.textContent =
            String(days)
                .padStart(2, "0");

    }


    if (hoursEl) {

        hoursEl.textContent =
            String(hours)
                .padStart(2, "0");

    }


    if (minutesEl) {

        minutesEl.textContent =
            String(minutes)
                .padStart(2, "0");

    }


    if (secondsEl) {

        secondsEl.textContent =
            String(seconds)
                .padStart(2, "0");

    }

}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);


// ========================================
// MUSIC
// ========================================

on(
    musicButton,
    "click",
    async () => {

        if (!music) {

            alert(
                "Elemen musik belum tersedia di halaman."
            );

            return;

        }


        try {

            if (music.paused) {

                await music.play();


                musicButton.classList.add(
                    "playing"
                );


                musicButton.textContent =
                    "♫";

            } else {

                music.pause();


                musicButton.classList.remove(
                    "playing"
                );


                musicButton.textContent =
                    "♪";

            }

        } catch (error) {

            alert(
                "Masukkan file birthday.mp3 ke folder music terlebih dahulu."
            );

        }

    }
);


// ========================================
// LETTER
// ========================================

const letter =
    document.getElementById(
        "letterBox"
    );


const openLetter =
    document.getElementById(
        "openLetter"
    );


on(
    openLetter,
    "click",
    () => {

        if (letter) {

            letter.classList.add(
                "open"
            );

        }

    }
);


// Support amplop versi baru
const envelopeContainer =
    document.getElementById(
        "envelopeContainer"
    );


const openLetterButton =
    document.getElementById(
        "openLetterButton"
    );


const realLetter =
    document.getElementById(
        "realLetter"
    );


on(
    openLetterButton,
    "click",
    () => {

        if (!envelopeContainer) {
            return;
        }


        envelopeContainer.classList.add(
            "opening"
        );


        openLetterButton.textContent =
            "Opening... 💕";


        setTimeout(
            () => {

                envelopeContainer.classList.add(
                    "opened"
                );


                if (realLetter) {

                    realLetter.classList.add(
                        "show"
                    );

                }

            },
            1100
        );

    }
);


// ========================================
// PREMIUM PHOTO GALLERY
// ========================================

const photoInput =
    document.getElementById(
        "photoInput"
    );


const gallery =
    document.getElementById(
        "galleryContainer"
    );


const photoCount =
    document.getElementById(
        "photoCount"
    );


const galleryEmpty =
    document.getElementById(
        "galleryEmpty"
    );


const photoLightbox =
    document.getElementById(
        "photoLightbox"
    );


const lightboxImage =
    document.getElementById(
        "lightboxImage"
    );


const lightboxTitle =
    document.getElementById(
        "lightboxTitle"
    );


const lightboxDescription =
    document.getElementById(
        "lightboxDescription"
    );


const lightboxNumber =
    document.getElementById(
        "lightboxNumber"
    );


const lightboxClose =
    document.getElementById(
        "lightboxClose"
    );


const lightboxPrev =
    document.getElementById(
        "lightboxPrev"
    );


const lightboxNext =
    document.getElementById(
        "lightboxNext"
    );


let currentPhotoIndex =
    0;


// ========================================
// GET PHOTOS
// ========================================

function getPhotos() {

    if (!gallery) {
        return [];
    }


    return Array.from(
        gallery.querySelectorAll(
            ".memory-card"
        )
    );

}


// ========================================
// UPDATE PHOTO COUNT
// ========================================

function updatePhotoCount() {

    if (!gallery) {
        return;
    }


    const total =
        getPhotos().length;


    if (photoCount) {

        photoCount.textContent =
            `${total} ${
                total === 1
                    ? "memory"
                    : "memories"
            }`;

    }


    if (galleryEmpty) {

        galleryEmpty.classList.toggle(
            "show",
            total === 0
        );

    }

}


// ========================================
// OPEN PHOTO LIGHTBOX
// ========================================

function openPhotoLightbox(
    index
) {

    const photos =
        getPhotos();


    if (
        !photos.length ||
        !photoLightbox
    ) {

        return;

    }


    if (index < 0) {

        index =
            photos.length - 1;

    }


    if (
        index >= photos.length
    ) {

        index = 0;

    }


    currentPhotoIndex =
        index;


    const card =
        photos[index];


    const image =
        card.querySelector(
            "img"
        );


    const title =
        card.querySelector(
            ".memory-caption h3"
        );


    const description =
        card.querySelector(
            ".memory-caption p"
        );


    if (!image) {
        return;
    }


    if (lightboxImage) {

        lightboxImage.src =
            image.src;


        lightboxImage.alt =
            image.alt ||
            "Memory";

    }


    if (lightboxTitle) {

        lightboxTitle.textContent =
            title
                ? title.textContent
                : "Beautiful Memory";

    }


    if (lightboxDescription) {

        lightboxDescription.textContent =
            description
                ? description.textContent
                : "";

    }


    if (lightboxNumber) {

        lightboxNumber.textContent =
            `MEMORY ${
                String(index + 1)
                    .padStart(2, "0")
            }`;

    }


    photoLightbox.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";

}


// ========================================
// CLOSE PHOTO LIGHTBOX
// ========================================

function closePhotoLightbox() {

    if (!photoLightbox) {
        return;
    }


    photoLightbox.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}


// ========================================
// SETUP MEMORY CARDS
// ========================================

function setupMemoryCards() {

    getPhotos().forEach(
        (
            card,
            index
        ) => {

            const imageArea =
                card.querySelector(
                    ".memory-image"
                );


            if (
                !imageArea ||
                imageArea.dataset
                    .lightboxReady === "true"
            ) {

                return;

            }


            imageArea.dataset
                .lightboxReady =
                "true";


            imageArea.addEventListener(
                "click",
                () => {

                    openPhotoLightbox(
                        index
                    );

                }
            );

        }
    );

}


// ========================================
// LIGHTBOX BUTTONS
// ========================================

on(
    lightboxClose,
    "click",
    closePhotoLightbox
);


on(
    lightboxPrev,
    "click",
    event => {

        event.stopPropagation();


        openPhotoLightbox(
            currentPhotoIndex - 1
        );

    }
);


on(
    lightboxNext,
    "click",
    event => {

        event.stopPropagation();


        openPhotoLightbox(
            currentPhotoIndex + 1
        );

    }
);


// ========================================
// LIGHTBOX BACKGROUND
// ========================================

if (photoLightbox) {

    const background =
        photoLightbox.querySelector(
            ".lightbox-background"
        );


    on(
        background,
        "click",
        closePhotoLightbox
    );

}


// ========================================
// UPLOAD NEW PHOTOS
// ========================================

// ========================================
// PHOTO STORAGE
// ========================================

const PHOTO_STORAGE_KEY =
    "birthday_website_photos";


function getSavedPhotos() {

    try {

        return JSON.parse(
            localStorage.getItem(
                PHOTO_STORAGE_KEY
            )
        ) || [];

    } catch (error) {

        console.error(
            "Gagal membaca foto:",
            error
        );

        return [];

    }

}


function savePhotos(photos) {

    try {

        localStorage.setItem(
            PHOTO_STORAGE_KEY,
            JSON.stringify(photos)
        );

    } catch (error) {

        console.error(
            "Gagal menyimpan foto:",
            error
        );

        alert(
            "Penyimpanan foto penuh. Coba gunakan foto yang lebih kecil."
        );

    }

}


// ========================================
// LOAD SAVED PHOTOS
// ========================================

function loadSavedPhotos() {

    if (!gallery) {
        return;
    }


    const savedPhotos =
        getSavedPhotos();


    savedPhotos.forEach(
        (
            photo,
            index
        ) => {

            createUploadedPhotoCard(
                photo,
                index,
                false
            );

        }
    );


    setupMemoryCards();

    updatePhotoCount();

}


// ========================================
// CREATE PHOTO CARD
// ========================================

function createUploadedPhotoCard(
    photo,
    index,
    save = true
) {

    if (!gallery) {
        return;
    }


    const card =
        document.createElement(
            "article"
        );


    card.className =
        "memory-card uploaded-memory";


    card.dataset.uploaded =
        "true";


    card.innerHTML = `

        <div class="memory-image">

            <img
                src="${photo.src}"
                alt="${photo.name || "Memory"}"
            >

            <div class="memory-overlay">

                <span>
                    View Memory
                </span>

                <strong>
                    ↗
                </strong>

            </div>

        </div>


        <div class="memory-caption">

            <small>
                MEMORY ${String(
                    index + 1
                ).padStart(2, "0")}
            </small>

            <h3>
                A Special Memory 💕
            </h3>

            <p>
                A moment worth remembering forever.
            </p>

            <button
                type="button"
                class="delete-photo"
                data-photo-index="${index}"
            >
                Hapus Foto
            </button>

        </div>

    `;


    gallery.appendChild(
        card
    );


    const deleteButton =
        card.querySelector(
            ".delete-photo"
        );


    on(
        deleteButton,
        "click",
        event => {

            event.stopPropagation();


            deleteUploadedPhoto(
                index
            );

        }
    );


    if (save) {

        const photos =
            getSavedPhotos();


        photos.push(
            photo
        );


        savePhotos(
            photos
        );

    }

}


// ========================================
// DELETE PHOTO
// ========================================

function deleteUploadedPhoto(
    index
) {

    const confirmed =
        confirm(
            "Hapus foto ini dari album?"
        );


    if (!confirmed) {
        return;
    }


    const photos =
        getSavedPhotos();


    photos.splice(
        index,
        1
    );


    savePhotos(
        photos
    );


    document
        .querySelectorAll(
            ".uploaded-memory"
        )
        .forEach(
            card => card.remove()
        );


    loadSavedPhotos();

}


// ========================================
// UPLOAD NEW PHOTOS
// ========================================

on(
    photoInput,
    "change",
    function () {

        const files =
            Array.from(
                this.files || []
            );


        if (!files.length) {
            return;
        }


        files.forEach(
            (
                file,
                fileIndex
            ) => {

                if (
                    !file.type.startsWith(
                        "image/"
                    )
                ) {

                    return;

                }


                const reader =
                    new FileReader();


                reader.onload =
                    event => {

                        const photo = {

                            src:
                                event.target.result,

                            name:
                                file.name,

                            createdAt:
                                Date.now()

                        };


                        const savedPhotos =
                            getSavedPhotos();


                        createUploadedPhotoCard(
                            photo,
                            savedPhotos.length,
                            true
                        );


                        setupMemoryCards();


                        updatePhotoCount();


                        createConfetti();

                    };


                reader.readAsDataURL(
                    file
                );

            }
        );


        this.value = "";

    }
);


// ========================================
// LOAD PHOTOS ON START
// ========================================

loadSavedPhotos();


updatePhotoCount();


setupMemoryCards();


// ========================================
// KEYBOARD CONTROLS
// ========================================

document.addEventListener(
    "keydown",
    event => {

        if (
            !photoLightbox ||
            !photoLightbox.classList.contains(
                "active"
            )
        ) {

            return;

        }


        if (
            event.key === "Escape"
        ) {

            closePhotoLightbox();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            openPhotoLightbox(
                currentPhotoIndex - 1
            );

        }


        if (
            event.key === "ArrowRight"
        ) {

            openPhotoLightbox(
                currentPhotoIndex + 1
            );

        }

    }
);


// ========================================
// WISH
// ========================================

const wishInput =
    document.getElementById(
        "wishInput"
    );


const wishButton =
    document.getElementById(
        "wishButton"
    );


const wishResult =
    document.getElementById(
        "wishResult"
    );


on(
    wishButton,
    "click",
    () => {

        if (
            !wishInput ||
            !wishResult
        ) {

            return;

        }


        const wish =
            wishInput.value.trim();


        if (!wish) {

            wishResult.textContent =
                "Tulis harapan terlebih dahulu ✨";

            return;

        }


        wishResult.textContent =
            `✨ Semoga harapan "${wish}" menjadi kenyataan!`;


        wishInput.value =
            "";


        createConfetti();

    }
);


// Tekan Enter untuk mengirim harapan
on(
    wishInput,
    "keydown",
    event => {

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();


            if (wishButton) {

                wishButton.click();

            }

        }

    }
);


// ========================================
// SURPRISE MODAL
// ========================================

const modal =
    document.getElementById("surpriseModal");

const surpriseButton =
    document.getElementById("surpriseButton");

if (surpriseButton) {
    surpriseButton.addEventListener(
        "click",
        openSurprise
    );
}

const celebrateButton =
    document.getElementById("celebrateButton");

const closeModal =
    document.getElementById("closeModal");

const celebrateAgain =
    document.getElementById("celebrateAgain");


function openSurprise() {
    alert("🎁 SURPRISE BERHASIL DITEKAN!");

    const popup = document.createElement("div");

    popup.style.position = "fixed";
    popup.style.inset = "0";
    popup.style.zIndex = "99999";
    popup.style.background = "rgba(0,0,0,0.9)";
    popup.style.display = "flex";
    popup.style.alignItems = "center";
    popup.style.justifyContent = "center";
    popup.style.padding = "20px";

    popup.innerHTML = `
        <div style="
            position:relative;
            width:min(500px, 95vw);
            padding:30px;
            border-radius:25px;
            background:#201020;
            text-align:center;
            color:white;
        ">

            <button
                id="testCloseSurprise"
                style="
                    position:absolute;
                    right:15px;
                    top:15px;
                    width:40px;
                    height:40px;
                    border:0;
                    border-radius:50%;
                    background:#ffffff22;
                    color:white;
                    font-size:25px;
                    cursor:pointer;
                "
            >
                ×
            </button>

            <div style="font-size:50px;">
                🎁
            </div>

            <h2 style="color:#ff9bc5;">
                HAPPY BIRTHDAY ❤️
            </h2>

            <img
                src="image/surprise.jpg"
                alt="Foto kejutan"
                style="
                    width:100%;
                    max-height:350px;
                    object-fit:cover;
                    border-radius:18px;
                    margin:20px 0;
                "
                onerror="
                    this.style.display='none';
                    document.getElementById('testPhotoError').style.display='block';
                "
            >

            <div
                id="testPhotoError"
                style="
                    display:none;
                    padding:40px 10px;
                    color:#ff9bc5;
                "
            >
                📸 Foto tidak ditemukan.<br><br>
                Pastikan ada:<br>
                <b>image/surprise.jpg</b>
            </div>

            <p>
                WLEEE CIEEE ULANGG TAHUN WKWKWK
                Semoga hari ini menjadi hari
                yang sangat spesial untukndu seng. ❤️
            </p>

            <div style="font-size:25px;">
                ❤️ 💕 ✨ 💗 💖
            </div>

        </div>
    `;

    document.body.appendChild(popup);

    document
        .getElementById("testCloseSurprise")
        .addEventListener("click", function () {
            popup.remove();
        });
}


// ========================================
// CONFETTI
// ========================================

function createConfetti() {

    const canvas =
        document.createElement(
            "canvas"
        );


    canvas.style.position =
        "fixed";


    canvas.style.left =
        "0";


    canvas.style.top =
        "0";


    canvas.style.width =
        "100%";


    canvas.style.height =
        "100%";


    canvas.style.pointerEvents =
        "none";


    canvas.style.zIndex =
        "5000";


    document.body.appendChild(
        canvas
    );


    const context =
        canvas.getContext(
            "2d"
        );


    if (!context) {

        canvas.remove();

        return;

    }


    function resize() {

        canvas.width =
            window.innerWidth;


        canvas.height =
            window.innerHeight;

    }


    resize();


    const colors = [

        "#ff6fae",
        "#ff9ac5",
        "#9d7cff",
        "#ffd166",
        "#ffffff"

    ];


    const pieces = [];


    for (
        let i = 0;
        i < 180;
        i++
    ) {

        pieces.push({

            x:
                window.innerWidth /
                2,

            y:
                window.innerHeight /
                2,

            size:
                Math.random() *
                8 + 3,

            speedX:
                (
                    Math.random() -
                    0.5
                ) * 15,

            speedY:
                (
                    Math.random() -
                    0.8
                ) * 15,

            rotation:
                Math.random() * 6,

            color:
                colors[
                    Math.floor(
                        Math.random() *
                        colors.length
                    )
                ],

            life: 100

        });

    }


    function animate() {

        context.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        let active = 0;


        pieces.forEach(
            piece => {

                if (
                    piece.life <= 0
                ) {

                    return;

                }


                active++;


                piece.x +=
                    piece.speedX;


                piece.y +=
                    piece.speedY;


                piece.speedY +=
                    0.2;


                piece.rotation +=
                    0.2;


                piece.life--;


                context.save();


                context.translate(
                    piece.x,
                    piece.y
                );


                context.rotate(
                    piece.rotation
                );


                context.fillStyle =
                    piece.color;


                context.fillRect(

                    -piece.size / 2,

                    -piece.size / 2,

                    piece.size,

                    piece.size

                );


                context.restore();

            }
        );


        if (active > 0) {

            requestAnimationFrame(
                animate
            );

        } else {

            canvas.remove();

        }

    }


    animate();

}

// ========================================
// FLOATING HEARTS
// ========================================

function createFloatingHeart() {

    const heart =
        document.createElement(
            "div"
        );


    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💓",
        "💘"
    ];


    heart.className =
        "floating-heart";


    heart.textContent =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];


    const startX =
        Math.random() *
        100;


    const moveX =
        (
            Math.random() -
            0.5
        ) * 180;


    const moveX2 =
        (
            Math.random() -
            0.5
        ) * 300;


    const rotate =
        (
            Math.random() -
            0.5
        ) * 40;


    const rotate2 =
        (
            Math.random() -
            0.5
        ) * 100;


    heart.style.left =
        `${startX}%`;


    heart.style.setProperty(
        "--move-x",
        `${moveX}px`
    );


    heart.style.setProperty(
        "--move-x-2",
        `${moveX2}px`
    );


    heart.style.setProperty(
        "--rotate",
        `${rotate}deg`
    );


    heart.style.setProperty(
        "--rotate-2",
        `${rotate2}deg`
    );


    heart.style.animationDuration =
        `${4 + Math.random() * 3}s`;


    document.body.appendChild(
        heart
    );


    setTimeout(
        () => {

            heart.remove();

        },
        7500
    );

}


// ========================================
// START HEART ANIMATION
// ========================================

let heartAnimationInterval =
    null;


function startHeartAnimation() {

    if (
        heartAnimationInterval
    ) {

        return;

    }


    createFloatingHeart();


    heartAnimationInterval =
        setInterval(
            () => {

                createFloatingHeart();

            },
            900
        );

}


// Mulai setelah halaman siap

setTimeout(
    startHeartAnimation,
    2500
);


// ========================================
// CLICK HEART EFFECT
// ========================================

document.addEventListener(
    "click",
    event => {

        // Jangan buat hati ketika
        // klik input atau tombol tertentu

        if (
            event.target.closest(
                "button, input, textarea, select, a"
            )
        ) {

            return;

        }


        const heart =
            document.createElement(
                "div"
            );


        const hearts = [
            "❤️",
            "💕",
            "💗",
            "✨"
        ];


        heart.className =
            "click-heart";


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.left =
            `${event.clientX}px`;


        heart.style.top =
            `${event.clientY}px`;


        heart.style.setProperty(
            "--heart-x",
            `${(
                Math.random() - 0.5
            ) * 100}px`
        );


        document.body.appendChild(
            heart
        );


        setTimeout(
            () => {

                heart.remove();

            },
            1300
        );

    }
);


// ========================================
// SPARKLE EFFECT
// ========================================

function createSparkles(
    x,
    y,
    amount = 8
) {

    const symbols = [
        "✦",
        "✧",
        "✨",
        "⋆"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const sparkle =
            document.createElement(
                "div"
            );


        sparkle.className =
            "sparkle";


        sparkle.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        sparkle.style.left =
            `${x}px`;


        sparkle.style.top =
            `${y}px`;


        sparkle.style.setProperty(
            "--sparkle-x",
            `${(
                Math.random() - 0.5
            ) * 180}px`
        );


        sparkle.style.setProperty(
            "--sparkle-y",
            `${(
                Math.random() - 0.5
            ) * 180}px`
        );


        sparkle.style.animationDelay =
            `${Math.random() * 0.2}s`;


        document.body.appendChild(
            sparkle
        );


        setTimeout(
            () => {

                sparkle.remove();

            },
            1800
        );

    }

}


// ========================================
// PARTICLES BACKGROUND
// ========================================

const particleCanvas =
    document.getElementById(
        "particles"
    );


const particleContext =
    particleCanvas
        ? particleCanvas.getContext(
            "2d"
        )
        : null;


let particles = [];


function resizeParticles() {

    if (!particleCanvas) {
        return;
    }


    particleCanvas.width =
        window.innerWidth;


    particleCanvas.height =
        window.innerHeight;

}


function createParticles() {

    if (!particleCanvas) {
        return;
    }


    particles = [];


    for (
        let i = 0;
        i < 70;
        i++
    ) {

        particles.push({

            x:
                Math.random() *
                window.innerWidth,

            y:
                Math.random() *
                window.innerHeight,

            radius:
                Math.random() * 2,

            speed:
                Math.random() *
                0.4 + 0.1

        });

    }

}


function drawParticles() {

    if (
        !particleCanvas ||
        !particleContext
    ) {

        return;

    }


    particleContext.clearRect(

        0,

        0,

        window.innerWidth,

        window.innerHeight

    );


    particles.forEach(
        particle => {

            particle.y +=
                particle.speed;


            if (
                particle.y >
                window.innerHeight
            ) {

                particle.y = 0;

            }


            particleContext.beginPath();


            particleContext.arc(

                particle.x,

                particle.y,

                particle.radius,

                0,

                Math.PI * 2

            );


            particleContext.fillStyle =
                "rgba(255,190,220,0.6)";


            particleContext.fill();

        }
    );


    requestAnimationFrame(
        drawParticles
    );

}


if (
    particleCanvas &&
    particleContext
) {

    resizeParticles();


    createParticles();


    drawParticles();


    window.addEventListener(
        "resize",
        () => {

            resizeParticles();

            createParticles();

        }
    );

}


// ========================================
// SCROLL REVEAL
// ========================================

const revealElements =
    $$(
        ".timeline-memory, .memory-card, .story-card, .final-card"
    );


if (
    "IntersectionObserver"
    in window
) {

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "revealed"
                            );


                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },

            {
                threshold: 0.15
            }

        );


    revealElements.forEach(
        element => {

            element.classList.add(
                "scroll-hidden"
            );


            revealObserver.observe(
                element
            );

        }
    );

} else {

    revealElements.forEach(
        element => {

            element.classList.add(
                "revealed"
            );

        }
    );

}


// ========================================
// FINAL LOADER SAFETY NET
// ========================================

hideLoadingScreen();


// ========================================
// DONE
// ========================================

console.log(
    "🎂 Birthday website loaded successfully!"
);

// ========================================
// PHOTO LIGHTBOX
// ========================================

function initPhotoLightbox() {

    const images =
        document.querySelectorAll(
            ".gallery img, .memory-card img, .timeline img"
        );


    if (!images.length) {

        return;

    }


    const lightbox =
        document.createElement("div");

    lightbox.className =
        "photo-lightbox";


    lightbox.innerHTML = `

        <button
            class="photo-lightbox-close"
            type="button"
        >
            ×
        </button>

        <img
            src=""
            alt="Preview foto"
        >

    `;


    document.body.appendChild(
        lightbox
    );


    const preview =
        lightbox.querySelector("img");


    const close =
        lightbox.querySelector(
            ".photo-lightbox-close"
        );


    images.forEach(image => {

        image.addEventListener(
            "click",
            () => {

                preview.src =
                    image.src;

                preview.alt =
                    image.alt ||
                    "Foto kenangan";

                lightbox.classList.add(
                    "active"
                );

                document.body.style.overflow =
                    "hidden";

            }
        );

    });


    function closeLightbox() {

        lightbox.classList.remove(
            "active"
        );

        document.body.style.overflow =
            "";

    }


    close.addEventListener(
        "click",
        closeLightbox
    );


    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target === lightbox
            ) {

                closeLightbox();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeLightbox();

            }

        }
    );

}


// Jalankan setelah halaman selesai

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initPhotoLightbox
    );

} else {

    initPhotoLightbox();

}

/* =========================================================
   CELEBRATE BUTTON
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const celebrateButton =
        document.getElementById("celebrateButton");

    const surpriseModal =
        document.getElementById("surpriseModal");

    const closeModal =
        document.getElementById("closeModal");

    const celebrateAgain =
        document.getElementById("celebrateAgain");

    const birthdayMusic =
        document.getElementById("birthdayMusic");


    /* =========================================
       OPEN SURPRISE
    ========================================= */

    function openBirthdaySurprise() {

        /* Buka modal */

        if (surpriseModal) {

            surpriseModal.classList.add("active");

            surpriseModal.classList.add("show");

            document.body.classList.add("modal-open");

        }


        /* Jalankan confetti */

        createConfetti();


        /* Jalankan hati */

        createFloatingHearts();


        /* Putar musik */

        if (birthdayMusic) {

            birthdayMusic
                .play()
                .catch(function () {

                    console.log(
                        "Browser menunggu interaksi pengguna untuk memutar musik."
                    );

                });

        }

    }


    /* =========================================
       CLOSE SURPRISE
    ========================================= */

    function closeBirthdaySurprise() {

        if (surpriseModal) {

            surpriseModal.classList.remove("active");

            surpriseModal.classList.remove("show");

            document.body.classList.remove("modal-open");

        }

    }


    /* =========================================
       CELEBRATE BUTTON
    ========================================= */

    if (celebrateButton) {

        celebrateButton.addEventListener(
            "click",
            openBirthdaySurprise
        );

    }


    /* =========================================
       CELEBRATE AGAIN
    ========================================= */

    if (celebrateAgain) {

        celebrateAgain.addEventListener(
            "click",
            function () {

                createConfetti();

                createFloatingHearts();

            }
        );

    }


    /* =========================================
       CLOSE BUTTON
    ========================================= */

    if (closeModal) {

        closeModal.addEventListener(
            "click",
            closeBirthdaySurprise
        );

    }


    /* =========================================
       CLICK OUTSIDE MODAL
    ========================================= */

    if (surpriseModal) {

        surpriseModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === surpriseModal
                ) {

                    closeBirthdaySurprise();

                }

            }
        );

    }


    /* =========================================
       ESC KEY
    ========================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeBirthdaySurprise();

            }

        }
    );


    /* =====================================================
       CONFETTI
       ===================================================== */

    function createConfetti() {

        const symbols = [
            "🎉",
            "🎊",
            "✨",
            "💖",
            "💕",
            "🌸",
            "⭐"
        ];


        for (let i = 0; i < 45; i++) {

            const confetti =
                document.createElement("div");


            confetti.className =
                "birthday-confetti";


            confetti.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];


            confetti.style.left =
                Math.random() * 100 + "vw";


            confetti.style.animationDelay =
                Math.random() * 0.8 + "s";


            confetti.style.fontSize =
                (14 + Math.random() * 20) + "px";


            document.body.appendChild(
                confetti
            );


            setTimeout(
                function () {

                    confetti.remove();

                },
                4500
            );

        }

    }


    /* =====================================================
       FLOATING HEARTS
       ===================================================== */

    function createFloatingHearts() {

        for (let i = 0; i < 25; i++) {

            const heart =
                document.createElement("div");


            heart.className =
                "birthday-floating-heart";


            heart.textContent =
                Math.random() > 0.5
                    ? "❤️"
                    : "💕";


            heart.style.left =
                Math.random() * 100 + "vw";


            heart.style.animationDelay =
                Math.random() * 1.5 + "s";


            heart.style.fontSize =
                (14 + Math.random() * 20) + "px";


            document.body.appendChild(
                heart
            );


            setTimeout(
                function () {

                    heart.remove();

                },
                5000
            );

        }

    }

});

/* =========================================================
   PREMIUM MEMORY GALLERY
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const galleryContainer =
        document.getElementById("galleryContainer");

    const photoInput =
        document.getElementById("photoInput");

    const photoCount =
        document.getElementById("photoCount");

    const galleryEmpty =
        document.getElementById("galleryEmpty");

    const photoLightbox =
        document.getElementById("photoLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxClose =
        document.getElementById("lightboxClose");

    const lightboxPrev =
        document.getElementById("lightboxPrev");

    const lightboxNext =
        document.getElementById("lightboxNext");

    const lightboxNumber =
        document.getElementById("lightboxNumber");

    const lightboxTitle =
        document.getElementById("lightboxTitle");

    const lightboxDescription =
        document.getElementById("lightboxDescription");


    /* =========================================
       DATA FOTO
    ========================================= */

    let galleryItems = [];

    let currentPhotoIndex = 0;


    /* =========================================
       LOAD FOTO DARI HTML
    ========================================= */

    function loadExistingPhotos() {

        if (!galleryContainer) {
            return;
        }


        const cards =
            galleryContainer.querySelectorAll(
                ".memory-card"
            );


        galleryItems = [];


        cards.forEach(function (card) {

            const image =
                card.querySelector("img");

            const title =
                card.querySelector("h3");

            const description =
                card.querySelector("p");

            if (!image) {
                return;
            }


            galleryItems.push({

                src: image.src,

                title:
                    title
                        ? title.textContent.trim()
                        : "Beautiful Memory",

                description:
                    description
                        ? description.textContent.trim()
                        : "A beautiful moment."

            });

        });


        updatePhotoCount();

    }


    /* =========================================
       UPDATE JUMLAH FOTO
    ========================================= */

    function updatePhotoCount() {

        if (!photoCount) {
            return;
        }


        const total =
            galleryItems.length;


        photoCount.textContent =
            total +
            (total === 1
                ? " memory"
                : " memories");


        if (galleryEmpty) {

            if (total === 0) {

                galleryEmpty.style.display =
                    "block";

            } else {

                galleryEmpty.style.display =
                    "none";

            }

        }

    }


    /* =========================================
       BUKA LIGHTBOX
    ========================================= */

    function openLightbox(index) {

        if (
            !galleryItems.length ||
            !photoLightbox ||
            !lightboxImage
        ) {

            return;

        }


        currentPhotoIndex = index;


        const item =
            galleryItems[currentPhotoIndex];


        lightboxImage.src =
            item.src;


        if (lightboxTitle) {

            lightboxTitle.textContent =
                item.title;

        }


        if (lightboxDescription) {

            lightboxDescription.textContent =
                item.description;

        }


        if (lightboxNumber) {

            lightboxNumber.textContent =
                "MEMORY " +
                String(currentPhotoIndex + 1)
                    .padStart(2, "0");

        }


        photoLightbox.classList.add(
            "active"
        );


        document.body.classList.add(
            "modal-open"
        );

    }


    /* =========================================
       TUTUP LIGHTBOX
    ========================================= */

    function closeLightbox() {

        if (!photoLightbox) {
            return;
        }


        photoLightbox.classList.remove(
            "active"
        );


        document.body.classList.remove(
            "modal-open"
        );

    }


    /* =========================================
       FOTO BERIKUTNYA
    ========================================= */

    function nextPhoto() {

        if (!galleryItems.length) {
            return;
        }


        currentPhotoIndex++;

        if (
            currentPhotoIndex >=
            galleryItems.length
        ) {

            currentPhotoIndex = 0;

        }


        openLightbox(
            currentPhotoIndex
        );

    }


    /* =========================================
       FOTO SEBELUMNYA
    ========================================= */

    function previousPhoto() {

        if (!galleryItems.length) {
            return;
        }


        currentPhotoIndex--;

        if (
            currentPhotoIndex < 0
        ) {

            currentPhotoIndex =
                galleryItems.length - 1;

        }


        openLightbox(
            currentPhotoIndex
        );

    }


    /* =========================================
       KLIK FOTO
    ========================================= */

    if (galleryContainer) {

        galleryContainer.addEventListener(
            "click",
            function (event) {

                const card =
                    event.target.closest(
                        ".memory-card"
                    );


                if (!card) {
                    return;
                }


                const cards =
                    Array.from(
                        galleryContainer
                            .querySelectorAll(
                                ".memory-card"
                            )
                    );


                const index =
                    cards.indexOf(card);


                if (index !== -1) {

                    openLightbox(index);

                }

            }
        );

    }


    /* =========================================
       BUTTON CLOSE
    ========================================= */

    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            closeLightbox
        );

    }


    /* =========================================
       NEXT
    ========================================= */

    if (lightboxNext) {

        lightboxNext.addEventListener(
            "click",
            nextPhoto
        );

    }


    /* =========================================
       PREVIOUS
    ========================================= */

    if (lightboxPrev) {

        lightboxPrev.addEventListener(
            "click",
            previousPhoto
        );

    }


    /* =========================================
       BACKGROUND
    ========================================= */

    if (photoLightbox) {

        const background =
            photoLightbox.querySelector(
                ".lightbox-background"
            );


        if (background) {

            background.addEventListener(
                "click",
                closeLightbox
            );

        }

    }


    /* =========================================
       KEYBOARD
    ========================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                !photoLightbox ||
                !photoLightbox.classList.contains(
                    "active"
                )
            ) {

                return;

            }


            if (
                event.key === "Escape"
            ) {

                closeLightbox();

            }


            if (
                event.key === "ArrowRight"
            ) {

                nextPhoto();

            }


            if (
                event.key === "ArrowLeft"
            ) {

                previousPhoto();

            }

        }
    );


    /* =========================================
       TAMBAH FOTO
    ========================================= */

    if (photoInput) {

        photoInput.addEventListener(
            "change",
            function (event) {

                const files =
                    Array.from(
                        event.target.files
                    );


                if (!files.length) {
                    return;
                }


                files.forEach(
                    function (file) {

                        if (
                            !file.type.startsWith(
                                "image/"
                            )
                        ) {

                            return;

                        }


                        const imageURL =
                            URL.createObjectURL(
                                file
                            );


                        addPhotoToGallery(
                            imageURL,
                            file.name
                        );

                    }
                );


                photoInput.value = "";

            }
        );

    }


    /* =========================================
       TAMBAHKAN FOTO KE GALLERY
    ========================================= */

    function addPhotoToGallery(
        imageURL,
        fileName
    ) {

        if (!galleryContainer) {
            return;
        }


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "memory-card";


        const memoryNumber =
            galleryItems.length + 1;


        card.innerHTML = `

            <div class="memory-image">

                <img
                    src="${imageURL}"
                    alt="${fileName}"
                >

                <div class="memory-overlay">

                    <span>
                        View Memory
                    </span>

                    <strong>
                        ↗
                    </strong>

                </div>

            </div>


            <div class="memory-caption">

                <small>
                    MEMORY ${String(memoryNumber).padStart(2, "0")}
                </small>

                <h3>
                    A New Memory 💗
                </h3>

                <p>
                    A beautiful moment worth remembering.
                </p>

            </div>

        `;


        galleryContainer.appendChild(
            card
        );


        galleryItems.push({

            src: imageURL,

            title:
                "A New Memory 💗",

            description:
                "A beautiful moment worth remembering."

        });


        updatePhotoCount();


        /* animasi */

        card.style.opacity = "0";

        card.style.transform =
            "translateY(30px)";


        requestAnimationFrame(
            function () {

                card.style.transition =
                    "all 0.6s ease";

                card.style.opacity = "1";

                card.style.transform =
                    "translateY(0)";

            }
        );

    }


    /* =========================================
       INITIALIZE
    ========================================= */

    loadExistingPhotos();

});