var video = document.querySelector("video"); // initialize video elemenet
 var vol = document.querySelector("#slider"); // initialize volumne from the slider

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

document.querySelector("#slower").addEventListener("click", function(){
	video.playbackRate *= 0.9;
	console.log(video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function(){
	video.playbackRate /= 0.9;
	console.log(video.playbackRate);
});

