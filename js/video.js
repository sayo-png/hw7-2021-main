var video = document.querySelector("video"); // initialize video elemenet
var vol = document.querySelector("#slider"); // initialize volumne from the slider
var muteButton = document.querySelector("#mute"); // initialze mute button

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video.autoplay = false; // turn off autoplay
	video.loop = false; // turn off looping

});

 document.querySelector("#play").addEventListener("click", function() {
 	console.log("Play Video");
	video.play();
 });

 // Update the volume information
 document.querySelector("#slider").addEventListener("change", function(){
	video.volume = vol.value / 100;
 });

 // Pause the video
 document.querySelector("#pause").addEventListener("click", function(){
	video.pause();
 });

 // Slow the video down
document.querySelector("#slower").addEventListener("click", function(){
	video.playbackRate *= 0.9;
	console.log(video.playbackRate);
});

// Speed up the video
document.querySelector("#faster").addEventListener("click", function(){
	video.playbackRate /= 0.9;
	console.log(video.playbackRate);
});

// Skip ahead
document.querySelector("#skip").addEventListener("click", function(){
	video.currentTime += 10;
	if (video.currentTime >= video.duration){
		video.currentTime = 0;
	}
	console.log(video.currentTime);
});

// Mute and unmute 
muteButton.addEventListener("click", function(){
	if (video.muted){
		// unmute
		video.muted = false;
		muteButton.textContent = "Mute";
	} else {
		video.muted = true;
		muteButton.textContent = "Unmute";
		
	}
});
