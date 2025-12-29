function login() {
    alert("Login Successful!");
    window.location.href = "home.html";
}

function signup() {
    alert("Signup Successful!");
    window.location.href = "login.html";
}

function logout() {
    window.location.href = "login.html";
}
function searchSong() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let songs = document.getElementsByClassName("song");

    for (let i = 0; i < songs.length; i++) {
        let title = songs[i]
            .getElementsByClassName("song-title")[0]
            .innerText.toLowerCase();

        if (title.includes(input)) {
            songs[i].style.display = "block";
        } else {
            songs[i].style.display = "none";
        }
    }
}







