// All YouTube Links
const moodLinks = {
    happy: "https://www.youtube.com/results?search_query=happy+songs",
    sad: "https://www.youtube.com/results?search_query=sad+songs",
    calm: "https://www.youtube.com/results?search_query=calm+music",
    energetic: "https://www.youtube.com/results?search_query=energetic+songs",
    love: "https://www.youtube.com/results?search_query=love+songs",
    mass: "https://www.youtube.com/results?search_query=mass+songs",
    beat: "https://www.youtube.com/results?search_query=beat+songs",
    retro: "https://www.youtube.com/results?search_query=retro+hits",
    trending: "https://www.youtube.com/results?search_query=trending+songs",
    friendship: "https://www.youtube.com/results?search_query=friendship+songs",
    breakup: "https://www.youtube.com/results?search_query=breakup+songs",
    mother: "https://www.youtube.com/results?search_query=mother+songs",
    dj: "https://www.youtube.com/results?search_query=dj+songs",
    devotional: "https://www.youtube.com/results?search_query=devotional+songs",
    bgm: "https://www.youtube.com/results?search_query=trendy+bgm",

    // Actors
    vijay: "https://www.youtube.com/results?search_query=vijay+songs",
    allu: "https://www.youtube.com/results?search_query=allu+arjun+songs",
    charan: "https://www.youtube.com/results?search_query=ram+charan+songs",
    ntr: "https://www.youtube.com/results?search_query=jr+ntr+songs",
    nani: "https://www.youtube.com/results?search_query=nani+songs",
    surya: "https://www.youtube.com/results?search_query=surya+songs",
    dhanush: "https://www.youtube.com/results?search_query=dhanush+songs",
    yash: "https://www.youtube.com/results?search_query=yash+songs",
    prabhas: "https://www.youtube.com/results?search_query=prabhas+songs",

    // Singers
    sid: "https://www.youtube.com/results?search_query=sid+sriram+songs",
    anirudh: "https://www.youtube.com/results?search_query=anirudh+songs",
    spb: "https://www.youtube.com/results?search_query=spb+songs",
    karthik: "https://www.youtube.com/results?search_query=karthik+singer+songs",
    shreya: "https://www.youtube.com/results?search_query=shreya+ghoshal+songs"
};

// Open Link for any button
function openTune(type) {
    window.open(moodLinks[type], "_blank");
}

// Search Filter
function filterMoods() {
    let input = document.getElementById("searchBar").value.toLowerCase();
    let buttons = document.querySelectorAll("#moodList button");

    buttons.forEach(btn => {
        let text = btn.textContent.toLowerCase();
        btn.style.display = text.includes(input) ? "inline-block" : "none";
    });
}

// Dark Mode Switch
document.getElementById("themeSwitch").addEventListener("change", function () {
    document.body.classList.toggle("dark-mode");
});

// Custom Playlist
function openCustom() {
    let link = document.getElementById("customLink").value;

    if (link.trim() === "") {
        alert("Please enter a valid YouTube link!");
        return;
    }
    window.open(link, "_blank");
}
