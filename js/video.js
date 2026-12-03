var video = document.querySelector("video"); // initialize video elemenet
var volSlider = document.querySelector("#slider"); // initialize volumne from the slider
var muteButton = document.querySelector("#mute"); // initialze mute button
var vol = document.querySelector("#volume");
var vit = document.querySelector("#vintage");
var og = document.querySelector("#orig");


window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video.autoplay = false; // turn off autoplay
	video.loop = false; // turn off looping

});

 document.querySelector("#play").addEventListener("click", function() {
 	console.log("Play Video");
	video.play();
 });

 // Update the volume information and volume slider
 document.querySelector("#slider").addEventListener("change", function(){
	video.volume = volSlider.value / 100;
	vol.textContent = video.volume * 100;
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

// vintage
vit.addEventListener("click", function(){
	video.style.filter = 'grayscale(100%)';
	video.style.border = '6px double grey'
	video.style.borderRadius = '50px';
});


// original
og.addEventListener("click", function(){
	video.style.filter = 'none';
	video.style.border = '2px solid black';
	video.style.borderRadius = '0px';
});

