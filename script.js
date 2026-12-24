
/* =========================================
   DILRABO WEBSITE
   COMPLETE JAVASCRIPT
   ========================================= */


/* =========================================
   1. PAGE DATA
   ========================================= */

const pages = [

    // PAGE 1
    {
        type: "intro",

        image: "Dilrabo 11",

        title: "A Special Place",

        message:
            "Ba'zi insonlar hayotimizga o'ziga xos iliqlik olib kiradi. Ushbu kichik sahifalarni esa sizga bo'lgan samimiy e'tiborim va yaxshi tilaklarim ramzi sifatida tayyorladim. Har bir sahifada siz uchun alohida bir go'zallik yashiringan.",

        signature: "Samimiy ehtirom ila."
    },


    // PAGE 2
    {
        type: "gallery",

        title: "A Beautiful Moment",

        images: [
            "Dilrabo 1",
            "Dilrabo 2"
        ],

        message:
            "Oyna oldida tushgan rasmlaringiz ko'nglimga huzur bag'ishladi."
    },


    // PAGE 3
    {
        type: "gallery",

        title: "A Beautiful Smile",

        images: [
            "Dilrabo 6",
            "Dilrabo 7",
            "Dilrabo 8"
        ],

        message:
            "Kulgingiz yuzingizga nur bag'ishlab turibdi, Poponam."
    },


    // PAGE 4
    {
        type: "gallery",

        title: "Just For You",

        images: [
            "Dilrabo 9",
            "Dilrabo 10"
        ],

        message:
            "Asalimni sevaman!!"
    },


    // PAGE 5
    {
        type: "video",

        title: "A Little Memory",

        video: "Love 1"
    },


    // PAGE 6
    {
        type: "video",

        title: "Another Memory",

        video: "Love 2"
    },


    // PAGE 7
    {
        type: "video",

        title: "One More Memory",

        video: "Love 3"
    }

];


/* =========================================
   2. GLOBAL VARIABLES
   ========================================= */

let currentPage = 0;

let activeImages = [];

let currentImageIndex = 0;

let touchStartX = 0;

let touchStartY = 0;

let lastTapTime = 0;

let lastTapX = 0;

let activeVideo = null;

let activeVideoStage = null;


/* =========================================
   3. HTML ELEMENTS
   ========================================= */

const content = document.getElementById("content");

const pageNumber = document.getElementById("pageNumber");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxDownload = document.getElementById("lightboxDownload");

const lightboxClose = document.getElementById("lightboxClose");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");


/* =========================================
   4. FILE PATHS
   ========================================= */

function getImagePath(name) {

    return `Image/${encodeURIComponent(name)}.jpg`;

}


function getVideoPath(name) {

    return `Video/${encodeURIComponent(name)}.mp4`;

}


/* =========================================
   5. IMAGE ERROR HANDLING
   ========================================= */

function handleImageError(image, name) {

    console.error(
        "IMAGE NOT FOUND:",
        name,
        image.src
    );

    image.alt = `${name} - Rasm topilmadi`;

    image.classList.add("image-error");

}


/* =========================================
   6. PAGE NAVIGATION
   ========================================= */

async function goToPage(index) {

    if (index < 0 || index >= pages.length) {

        return;

    }


    // Exit fullscreen before changing page.
    await exitFullscreenMode();


    // Stop and reset the previous video.
    if (activeVideo) {

        activeVideo.pause();

        try {

            activeVideo.currentTime = 0;

        } catch (error) {

            console.warn("Video reset:", error);

        }

        activeVideo.removeAttribute("src");

        activeVideo.load();

        activeVideo = null;

        activeVideoStage = null;

    }


    closeLightbox();

    currentPage = index;

    renderPage();


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


function goNext() {

    goToPage(currentPage + 1);

}


function goBack() {

    goToPage(currentPage - 1);

}


/* =========================================
   7. NAVIGATION BUTTONS
   ========================================= */

function createNavigation() {

    const navigation = document.createElement("div");

    navigation.className = "navigation";


    if (currentPage > 0) {

        const backButton = document.createElement("button");

        backButton.type = "button";

        backButton.className = "nav-button";

        backButton.textContent = "← Orqaga";

        backButton.addEventListener("click", goBack);

        navigation.appendChild(backButton);

    }


    if (currentPage < pages.length - 1) {

        const nextButton = document.createElement("button");

        nextButton.type = "button";

        nextButton.className = "nav-button primary";

        nextButton.textContent = "Keyingi →";

        nextButton.addEventListener("click", goNext);

        navigation.appendChild(nextButton);

    }

    else {

        const finishButton = document.createElement("button");

        finishButton.type = "button";

        finishButton.className = "nav-button primary";

        finishButton.textContent = "Boshidan ko'rish ↺";

        finishButton.addEventListener("click", () => {

            goToPage(0);

        });

        navigation.appendChild(finishButton);

    }


    return navigation;

}


/* =========================================
   8. RENDER PAGE
   ========================================= */

function renderPage() {

    const page = pages[currentPage];

    content.innerHTML = "";


    pageNumber.textContent =

        `${String(currentPage + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;


    const wrapper = document.createElement("div");

    wrapper.className = "page";


    if (page.type === "intro") {

        renderIntro(page, wrapper);

    }

    else if (page.type === "gallery") {

        renderGallery(page, wrapper);

    }

    else if (page.type === "video") {

        renderVideo(page, wrapper);

    }


    wrapper.appendChild(createNavigation());

    content.appendChild(wrapper);

}


/* =========================================
   9. INTRO PAGE
   ========================================= */

function renderIntro(page, wrapper) {

    const layout = document.createElement("div");

    layout.className = "intro-layout";


    const eyebrow = document.createElement("div");

    eyebrow.className = "eyebrow";

    eyebrow.textContent = "A SMALL GIFT FOR YOU";


    const title = document.createElement("h1");

    title.className = "page-title";

    title.textContent = page.title;


    const imageContainer = document.createElement("div");

    imageContainer.className = "intro-image";


    const image = document.createElement("img");

    image.src = getImagePath(page.image);

    image.alt = "Dilrabo";

    image.onerror = () => {

        handleImageError(image, page.image);

    };


    image.addEventListener("click", () => {

        openLightbox([page.image], 0);

    });


    imageContainer.appendChild(image);


    const paper = createPaper(

        page.message,

        page.signature

    );


    layout.append(

        eyebrow,

        title,

        imageContainer,

        paper

    );


    wrapper.appendChild(layout);

}


/* =========================================
   10. HISTORICAL PAPER
   ========================================= */

function createPaper(message, signature = "") {

    const paper = document.createElement("div");

    paper.className = "paper paper-message";


    const inner = document.createElement("div");

    inner.className = "paper-content";


    const decoration = document.createElement("div");

    decoration.className = "paper-decoration";

    decoration.textContent = "✦  ❦  ✦";


    const text = document.createElement("p");

    text.className = "paper-text";

    text.textContent = message;


    inner.append(

        decoration,

        text

    );


    if (signature) {

        const sign = document.createElement("div");

        sign.className = "paper-signature";

        sign.textContent = signature;

        inner.appendChild(sign);

    }


    paper.appendChild(inner);

    return paper;

}


/* =========================================
   11. GALLERY PAGE
   ========================================= */

function renderGallery(page, wrapper) {

    activeImages = page.images;

    currentImageIndex = 0;


    const eyebrow = document.createElement("div");

    eyebrow.className = "eyebrow";

    eyebrow.textContent = "A COLLECTION OF MOMENTS";


    const title = document.createElement("h1");

    title.className = "gallery-title";

    title.textContent = page.title;


    const grid = document.createElement("div");

    grid.className = "gallery-grid";


    page.images.forEach((name, index) => {

        const item = document.createElement("div");

        item.className = "gallery-item";


        const image = document.createElement("img");

        image.src = getImagePath(name);

        image.alt = name;

        image.loading = "lazy";

        image.onerror = () => {

            handleImageError(image, name);

        };


        const number = document.createElement("span");

        number.className = "photo-number";

        number.textContent =

            String(index + 1).padStart(2, "0");


        item.append(

            image,

            number

        );


        item.addEventListener("click", () => {

            openLightbox(page.images, index);

        });


        grid.appendChild(item);

    });


    const paper = createPaper(page.message);


    wrapper.append(

        eyebrow,

        title,

        grid,

        paper

    );

}


/* =========================================
   12. IMAGE LIGHTBOX
   ========================================= */

function openLightbox(images, index) {

    activeImages = images;

    currentImageIndex = index;

    updateLightbox();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


function updateLightbox() {

    const imageName = activeImages[currentImageIndex];

    const imagePath = getImagePath(imageName);


    lightboxImage.onerror = () => {

        handleImageError(lightboxImage, imageName);

    };


    lightboxImage.src = imagePath;

    lightboxImage.alt = imageName;


    lightboxDownload.href = imagePath;

    lightboxDownload.download = `${imageName}.jpg`;


    // Hide previous button on first image.
    lightboxPrev.style.display =

        currentImageIndex > 0 ? "grid" : "none";


    // Hide next button on last image.
    lightboxNext.style.display =

        currentImageIndex < activeImages.length - 1

            ? "grid"

            : "none";

}


function openAdjacentImage(direction) {

    const nextIndex = currentImageIndex + direction;


    // Do not move beyond the available images.
    if (

        nextIndex < 0 ||

        nextIndex >= activeImages.length

    ) {

        return;

    }


    currentImageIndex = nextIndex;

    updateLightbox();

}


function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


/* =========================================
   13. LIGHTBOX BUTTONS
   ========================================= */

lightboxClose.addEventListener("click", closeLightbox);


lightboxPrev.addEventListener("click", () => {

    openAdjacentImage(-1);

});


lightboxNext.addEventListener("click", () => {

    openAdjacentImage(1);

});


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* =========================================
   14. LIGHTBOX SWIPE
   ========================================= */

lightbox.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

    touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


lightbox.addEventListener("touchend", (event) => {

    const endX = event.changedTouches[0].screenX;

    const endY = event.changedTouches[0].screenY;


    const differenceX = endX - touchStartX;

    const differenceY = endY - touchStartY;


    // Ignore vertical gestures.
    if (Math.abs(differenceY) > Math.abs(differenceX)) {

        return;

    }


    if (Math.abs(differenceX) < 50) {

        return;

    }


    if (differenceX < 0) {

        openAdjacentImage(1);

    }

    else {

        openAdjacentImage(-1);

    }

}, { passive: true });


/* =========================================
   15. KEYBOARD CONTROLS
   ========================================= */

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {

        return;

    }


    if (event.key === "Escape") {

        closeLightbox();

    }


    if (event.key === "ArrowRight") {

        openAdjacentImage(1);

    }


    if (event.key === "ArrowLeft") {

        openAdjacentImage(-1);

    }

});


/* =========================================
   16. FULLSCREEN MANAGEMENT
   ========================================= */

async function exitFullscreenMode() {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        }

        else if (document.webkitFullscreenElement) {

            document.webkitExitFullscreen();

        }

        else if (

            activeVideo &&

            activeVideo.webkitDisplayingFullscreen &&

            activeVideo.webkitExitFullscreen

        ) {

            activeVideo.webkitExitFullscreen();

        }

    }

    catch (error) {

        console.error("Fullscreen exit error:", error);

    }

}


/* =========================================
   17. VIDEO PAGE
   ========================================= */

function renderVideo(page, wrapper) {

    const layout = document.createElement("div");

    layout.className = "video-layout";


    const eyebrow = document.createElement("div");

    eyebrow.className = "eyebrow";

    eyebrow.textContent = "A VIDEO COLLECTION";


    const title = document.createElement("h1");

    title.className = "page-title";

    title.textContent = page.title;


    const stage = document.createElement("div");

    stage.className = "video-stage";

    stage.style.position = "relative";


    const video = document.createElement("video");

    video.src = getVideoPath(page.video);

    video.controls = true;

    video.preload = "metadata";

    video.playsInline = true;

    video.setAttribute("playsinline", "");

    video.setAttribute("webkit-playsinline", "");

    video.controlsList = "nodownload nofullscreen noremoteplayback";

    video.disablePictureInPicture = true;


    video.addEventListener("error", () => {

        console.error(

            "VIDEO NOT FOUND:",

            video.src,

            video.error

        );

    });


    // Video starts from the beginning.
    video.addEventListener("loadedmetadata", () => {

        video.currentTime = 0;

    });


    stage.appendChild(video);


    activeVideo = video;

    activeVideoStage = stage;


    /* CUSTOM FULLSCREEN EXIT BUTTON */

    const exitButton = document.createElement("button");

    exitButton.type = "button";

    exitButton.className = "video-fullscreen-exit";

    exitButton.textContent = "✕  Exit Fullscreen";


    Object.assign(exitButton.style, {

        display: "none",

        position: "absolute",

        top: "15px",

        right: "15px",

        zIndex: "99999",

        padding: "11px 16px",

        background: "rgba(25, 18, 12, 0.9)",

        color: "#f2d7a5",

        border: "1px solid #c5a16a",

        borderRadius: "5px",

        fontSize: "14px",

        cursor: "pointer"

    });


    stage.appendChild(exitButton);


    exitButton.addEventListener("click", async () => {

        await exitFullscreenMode();

    });


    function updateFullscreenButton() {

        const isFullscreen =

            document.fullscreenElement === stage ||

            document.webkitFullscreenElement === stage;


        exitButton.style.display =

            isFullscreen ? "block" : "none";

    }


    document.addEventListener(

        "fullscreenchange",

        updateFullscreenButton

    );


    document.addEventListener(

        "webkitfullscreenchange",

        updateFullscreenButton

    );


    /* VIDEO TOOLS */

    const tools = document.createElement("div");

    tools.className = "video-tools";


    // FULLSCREEN
    const fullscreenButton = createVideoButton(

        "⛶ Fullscreen",

        async () => {

            try {

                if (

                    document.fullscreenElement ||

                    document.webkitFullscreenElement

                ) {

                    await exitFullscreenMode();

                    return;

                }


                if (stage.requestFullscreen) {

                    await stage.requestFullscreen();

                }

                else if (stage.webkitRequestFullscreen) {

                    stage.webkitRequestFullscreen();

                }

                else if (video.webkitEnterFullscreen) {

                    video.webkitEnterFullscreen();

                }

                else {

                    console.warn(

                        "Fullscreen is not supported."

                    );

                }

            }

            catch (error) {

                console.error("Fullscreen error:", error);

            }

        }

    );


    // MUTE
    const muteButton = createVideoButton(

        "🔊 Mute",

        () => {

            video.muted = !video.muted;

            muteButton.textContent =

                video.muted ? "🔇 Unmute" : "🔊 Mute";

        }

    );


    // DOWNLOAD
    const downloadButton = document.createElement("a");

    downloadButton.className = "video-tool-button";

    downloadButton.textContent = "↓ Download";

    downloadButton.href = getVideoPath(page.video);

    downloadButton.download = `${page.video}.mp4`;


    tools.append(

        fullscreenButton,

        muteButton,

        downloadButton

    );


    // INSTRUCTION
    const hint = document.createElement("p");

    hint.className = "video-hint";

    hint.textContent =

        "O'ng yoki chap tomonga ikki marta bosing — 5 soniya oldinga yoki orqaga.";


    layout.append(

        eyebrow,

        title,

        stage,

        tools,

        hint

    );


    wrapper.appendChild(layout);

}


/* =========================================
   18. VIDEO BUTTON CREATOR
   ========================================= */

function createVideoButton(label, callback) {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "video-tool-button";

    button.textContent = label;

    button.addEventListener("click", callback);

    return button;

}


/* =========================================
   19. VIDEO SEEKING
   ========================================= */

function seekVideo(video, direction) {

    if (!Number.isFinite(video.duration)) {

        return;

    }


    const newTime = video.currentTime + (direction * 5);


    video.currentTime = Math.max(

        0,

        Math.min(video.duration, newTime)

    );

}


/* =========================================
   20. VIDEO DOUBLE CLICK / DOUBLE TAP
   ========================================= */

function addVideoSeeking(video) {

    // Desktop double click.
    video.addEventListener("dblclick", (event) => {

        const rect = video.getBoundingClientRect();

        const clickX = event.clientX - rect.left;

        const middle = rect.width / 2;


        if (clickX > middle) {

            seekVideo(video, 1);

        }

        else {

            seekVideo(video, -1);

        }

    });


    // Mobile double tap.
    video.addEventListener("touchend", (event) => {

        const now = Date.now();

        const touch = event.changedTouches[0];

        const rect = video.getBoundingClientRect();

        const currentX = touch.clientX - rect.left;


        const timeDifference = now - lastTapTime;


        if (

            timeDifference < 320 &&

            Math.abs(currentX - lastTapX) < 70

        ) {

            const middle = rect.width / 2;


            if (currentX > middle) {

                seekVideo(video, 1);

            }

            else {

                seekVideo(video, -1);

            }


            lastTapTime = 0;

        }

        else {

            lastTapTime = now;

            lastTapX = currentX;

        }

    }, { passive: true });

}


/* =========================================
   21. START WEBSITE
   ========================================= */

renderPage();


console.log(
    "Dilrabo website successfully loaded!"
);

console.log(
    "Total pages:",
    pages.length
);
