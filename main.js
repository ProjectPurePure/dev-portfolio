// Navigation used by all three portfolio pages.
function toggleMenu() {
    const links = document.querySelector(".nav-links");

    if (!links) {
        return;
    }

    const isOpen = links.classList.toggle("show");
    document.body.classList.toggle("no-scroll", isOpen);
}

let fullscreenReturnFocus = null;

// Course buttons pass their viewer ID. The existing Google Doc button
// can keep calling openFullscreen() without an argument.
async function openFullscreen(target = "docContainer") {
    const container = typeof target === "string"
        ? document.getElementById(target)
        : target;

    if (!container || document.fullscreenElement) {
        return;
    }

    fullscreenReturnFocus = document.activeElement;

    try {
        await container.requestFullscreen();

        const closeButton = container.querySelector(
            ".viewer-exit, #exitFullscreenBtn"
        );
        closeButton?.focus({ preventScroll: true });
    } catch (error) {
        fullscreenReturnFocus = null;
        console.error("Could not open fullscreen:", error);
    }
}

async function exitFullscreen() {
    if (!document.fullscreenElement) {
        return;
    }

    try {
        await document.exitFullscreen();
    } catch (error) {
        console.error("Could not exit fullscreen:", error);
    }
}

// Restore focus after either the X button or the browser's Escape action.
document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && fullscreenReturnFocus) {
        fullscreenReturnFocus.focus({ preventScroll: true });
        fullscreenReturnFocus = null;
    }
});
