// Shows either the topic list or a single thread. The part of the address
// after "#" names the thread to show, so every thread has its own link and the
// browser's Back button returns to the list. Any element with the "thread"
// class and a data-thread name can be opened this way, so adding a thread
// needs no change here.
//
// Threads are named with data-thread rather than id on purpose. With a
// matching id, the browser jumps to the thread on its own, and that jump
// sometimes lands after the scroll to the top below and hides the header.

function showCurrentView() {
    const name = decodeURIComponent(window.location.hash.slice(1));
    let openThread = null;

    document.querySelectorAll(".thread").forEach(thread => {
        const isOpen = name !== "" && openThread === null && thread.dataset.thread === name;
        thread.style.display = isOpen ? "block" : "none";
        if (isOpen) {
            openThread = thread;
        }
    });
    document.getElementById("topics").style.display = openThread ? "none" : "block";

    // Start each thread at the top of the page with the header in view,
    // rather than wherever the list happened to be scrolled.
    if (openThread) {
        window.scrollTo(0, 0);
    }
}

document.addEventListener("DOMContentLoaded", showCurrentView);
window.addEventListener("hashchange", showCurrentView);
