async function searchSong() {
    let song = document.getElementById("song").value;

    if (song === "") {
        alert("Enter song name!");
        return;
    }

    const url = "https://spotify23.p.rapidapi.com/search/?q=" + song + "&type=tracks";

    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': 'YOUR_API_KEY',
            'X-RapidAPI-Host': 'spotify23.p.rapidapi.com'
        }
    };

    try {
        let response = await fetch(url, options);
        let data = await response.json();

        let track = data.tracks.items[0].data;

        document.getElementById("result").innerHTML =
            "Song: " + track.name + "<br>Artist: " + track.artists.items[0].profile.name;
    } catch (error) {
        alert("Error fetching data");
    }
}