function toggleFav(icon) {
    if (icon.innerText === "🤍") {
        icon.innerText = "❤️";
    } else {
        icon.innerText = "🤍";
    }
}
const audios = document.querySelectorAll("audio");
audios.forEach(audio => {
    audio.addEventListener("play", () => {
        audios.forEach(other => {
            if(other !== audio){
                other.pause();
            }
        });
    });
});

// Save favorite in localStorage
function saveFav(songCard){
    let favs = JSON.parse(localStorage.getItem('favs') || "[]");
    const name = songCard.querySelector('.song-name').innerText;
    if(!favs.includes(name)){
        favs.push(name);
    }
    localStorage.setItem('favs', JSON.stringify(favs));
}

// Remove favorite
function removeFav(songCard){
    let favs = JSON.parse(localStorage.getItem('favs') || "[]");
    const name = songCard.querySelector('.song-name').innerText;
    favs = favs.filter(f => f !== name);
    localStorage.setItem('favs', JSON.stringify(favs));
}

// Load favorites in Library section
function loadFavorites(){
    const favList = document.getElementById('favList');
    favList.innerHTML = '';
    const favs = JSON.parse(localStorage.getItem('favs') || "[]");

    const songs = document.querySelectorAll('#searchList .song-card');
    favs.forEach(favName => {
        songs.forEach(song => {
            if(song.querySelector('.song-name').innerText === favName){
                favList.appendChild(song.cloneNode(true));
            }
        });
    });
}