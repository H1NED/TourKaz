var audioPlayer = document.getElementById("audioPlayer");
var playButton = document.getElementById("playButton");

audioPlayer.volume = 0.1;

playButton.addEventListener("click", function() {
  if (audioPlayer.paused) {
    audioPlayer.play();
  } else {
    audioPlayer.pause();
  }
});