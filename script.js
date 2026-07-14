// =====================================
// ELEMENTS
// =====================================

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const searchInput = document.getElementById("searchInput");

const songCards = document.querySelectorAll(".song-card");

// =====================================
// SONG DATA
// =====================================

const songs = [

{
title:"Perfect",
artist:"Ed Sheeran",
src:"songs/song1.mp3",
cover:"images/cover1.jpg"
},

{
title:"Believer",
artist:"Imagine Dragons",
src:"songs/song2.mp3",
cover:"images/cover2.jpg"
},

{
title:"Faded",
artist:"Alan Walker",
src:"songs/song3.mp3",
cover:"images/cover3.jpg"
},

{
title:"Shape Of You",
artist:"Ed Sheeran",
src:"songs/song4.mp3",
cover:"images/cover4.jpg"
},

{
title:"Closer",
artist:"The Chainsmokers",
src:"songs/song5.mp3",
cover:"images/cover5.jpg"
},

{
title:"Let Me Love You",
artist:"DJ Snake",
src:"songs/song6.mp3",
cover:"images/cover6.jpg"
}

];

// =====================================

let currentSong = 0;

let isPlaying = false;

// =====================================
// LOAD SONG
// =====================================

function loadSong(index){

currentSong = index;

audio.src = songs[index].src;

title.textContent = songs[index].title;

artist.textContent = songs[index].artist;

cover.src = songs[index].cover;

songCards.forEach(card=>{

card.classList.remove("active");

});

songCards[index].classList.add("active");

}

// =====================================
// PLAY SONG
// =====================================

function playSong(){

audio.play();

isPlaying=true;

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}

// =====================================
// PAUSE SONG
// =====================================

function pauseSong(){

audio.pause();

isPlaying=false;

playBtn.innerHTML='<i class="fa-solid fa-play"></i>';

}

// =====================================
// PLAY BUTTON
// =====================================

playBtn.addEventListener("click",()=>{

if(isPlaying){

pauseSong();

}
else{

playSong();

}

});

// =====================================
// SONG CARD CLICK
// =====================================

songCards.forEach(card=>{

card.addEventListener("click",()=>{

const index=Number(card.dataset.index);

loadSong(index);

playSong();

});

});

// =====================================

loadSong(currentSong);

audio.volume=1;

volume.value=100;
// =====================================
// PREVIOUS SONG
// =====================================

prevBtn.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playSong();

});

// =====================================
// NEXT SONG
// =====================================

nextBtn.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();

});

// =====================================
// AUTO NEXT
// =====================================

audio.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();

});

// =====================================
// PROGRESS BAR
// =====================================

audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        const percent =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percent;

        currentTime.textContent =
            formatTime(audio.currentTime);

    }

});

// =====================================
// SONG DURATION
// =====================================

audio.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(audio.duration);

});

// =====================================
// SEEK SONG
// =====================================

progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});

// =====================================
// VOLUME
// =====================================

volume.addEventListener("input", () => {

    audio.volume = volume.value / 100;

});

// =====================================
// FORMAT TIME
// =====================================

function formatTime(time) {

    const minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    return `${minutes}:${seconds}`;

}
// =====================================
// LIVE SEARCH
// =====================================

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    songCards.forEach((card) => {

        const songName = card.querySelector("h3").textContent.toLowerCase();
        const artistName = card.querySelector("p").textContent.toLowerCase();

        if (
            songName.includes(value) ||
            artistName.includes(value)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// =====================================
// SPACEBAR PLAY / PAUSE
// =====================================

document.addEventListener("keydown", (e) => {

    if (e.code === "Space") {

        e.preventDefault();

        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }

    }

});

// =====================================
// DOUBLE CLICK TO PLAY
// =====================================

songCards.forEach((card) => {

    card.addEventListener("dblclick", () => {

        const index = Number(card.dataset.index);

        loadSong(index);

        playSong();

    });

});

// =====================================
// DEFAULT SETTINGS
// =====================================

audio.preload = "metadata";
audio.volume = 1;

// =====================================
// LOAD FIRST SONG
// =====================================

loadSong(0);