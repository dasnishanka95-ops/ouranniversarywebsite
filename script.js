const anniversary = new Date("June 15, 2026 00:00:00");

function updateCountdown() {

    const now = new Date();
    const diff = anniversary - now;

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor(
        (diff % (1000*60*60*24))
        /(1000*60*60)
    );

    const minutes = Math.floor(
        (diff % (1000*60*60))
        /(1000*60)
    );

    const seconds = Math.floor(
        (diff % (1000*60))
        /1000
    );

    document.getElementById("countdown").innerHTML =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}

setInterval(updateCountdown,1000);
updateCountdown();