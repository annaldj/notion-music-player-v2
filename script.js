// ===============================
// Elements
// ===============================


const audio = document.getElementById("audio");


const albumArt = document.getElementById("albumArt");
const albumImg = document.getElementById("albumImg");


const playPauseBtn =
document.getElementById("playPauseBtn");


const prevBtn =
document.getElementById("prevBtn");


const nextBtn =
document.getElementById("nextBtn");


const songName =
document.getElementById("songName");


const artists =
document.getElementById("artists");


const seekBar =
document.getElementById("seekBar");


const seekProgress =
document.getElementById("seekProgress");


const currentTimeEl =
document.getElementById("currentTime");


const totalTimeEl =
document.getElementById("totalTime");





// ===============================
// Songs
// ===============================


const songs = [


{
name:"True True (Piano Version)",
artist:"CAGNET",
src:"./music/01_CAGNET-True-True-Piano-Version.mp3",
image:"./images/01_CAGNET-True-True-Piano-Version.jpg"
},



{
name:"You",
artist:"Vietra",
src:"./music/02_Vietra-You.mp3",
image:"./images/02_Vietra-You.jpg"
},



{
name:"Propose",
artist:"Cho SungHwan",
src:"./music/03_Cho-SungHwan-Propose.mp3",
image:"./images/03_Cho-SungHwan-Propose.jpg"
}


];





let currentSong = 0;


let isPlaying = false;


let spinTween;



let lastRotation = 0;


let isDragging = false;





// ===============================
// Icons
// ===============================


const playIcon = `

<svg xmlns="http://www.w3.org/2000/svg"
width="25"
height="25"
viewBox="0 0 24 24"
fill="black">

<polygon points="6 3 20 12 6 21 6 3"></polygon>

</svg>

`;





const pauseIcon = `

<svg xmlns="http://www.w3.org/2000/svg"
width="25"
height="25"
viewBox="0 0 24 24"
fill="black">

<rect x="6" y="4" width="5" height="16"></rect>

<rect x="14" y="4" width="5" height="16"></rect>

</svg>

`;






// ===============================
// Load Song
// ===============================


function loadSong(){


const song =
songs[currentSong];



songName.textContent =
song.name;



artists.textContent =
song.artist;



audio.src =
song.src;



albumImg.src =
song.image;



audio.load();



}





// ===============================
// Play / Pause
// ===============================


function togglePlay(){


if(audio.paused){


audio.play();


isPlaying=true;


playPauseBtn.innerHTML =
pauseIcon;



startSpin();


}

else{


audio.pause();


isPlaying=false;


playPauseBtn.innerHTML =
playIcon;



stopSpin();


}


}







// ===============================
// Vinyl Rotation
// ===============================


function startSpin(){


if(spinTween)
spinTween.kill();



spinTween = gsap.to(
albumArt,
{

rotation:"+=360",

duration:8,

repeat:-1,

ease:"none"

}

);


}





function stopSpin(){


if(spinTween){

spinTween.kill();

}


}





// ===============================
// DJ Drag Scratching
// ===============================


Draggable.create(
albumArt,

{


type:"rotation",



onDragStart:function(){


isDragging=true;



if(spinTween){

spinTween.kill();

}



lastRotation =
this.rotation;


},




onDrag:function(){



let rotationChange =

this.rotation -
lastRotation;




// 每旋转一圈 = 10秒

let seconds =

(rotationChange / 360) * 10;



audio.currentTime += seconds;



// limit

if(audio.currentTime < 0){

audio.currentTime = 0;

}



if(audio.currentTime > audio.duration){

audio.currentTime =
audio.duration;

}




lastRotation =
this.rotation;



},




onDragEnd:function(){


isDragging=false;



if(isPlaying){

startSpin();

}



}



}

);







// ===============================
// Audio Progress
// ===============================


audio.addEventListener(
"timeupdate",

()=>{


if(!audio.duration)
return;



let percent =

(audio.currentTime /
audio.duration)
*100;



seekProgress.style.width =
percent+"%";



currentTimeEl.textContent =
formatTime(audio.currentTime);



}

);






audio.addEventListener(
"loadedmetadata",

()=>{


totalTimeEl.textContent =
formatTime(audio.duration);


}

);







// ===============================
// Seek Bar
// ===============================


seekBar.addEventListener(
"click",

(e)=>{


let rect =
seekBar.getBoundingClientRect();



let percent =

(e.clientX -
rect.left)
/ rect.width;



audio.currentTime =

percent *
audio.duration;



}

);







// ===============================
// Next Song
// ===============================


function nextSong(){


currentSong++;



if(currentSong >= songs.length){

currentSong=0;

}



changeSong();


}





// ===============================
// Previous Song
// ===============================


function previousSong(){


currentSong--;



if(currentSong < 0){

currentSong =
songs.length-1;

}



changeSong();


}







function changeSong(){



gsap.to(
[ songName, artists ],

{

opacity:0,

y:-10,

duration:.3,



onComplete:function(){


loadSong();



gsap.to(
[ songName, artists ],

{

opacity:1,

y:0,

duration:.3

}

);



if(isPlaying){

audio.play();

}



}



}

);


}







// ===============================
// End
// ===============================


audio.addEventListener(
"ended",

()=>{


nextSong();


}

);







// ===============================
// Button Events
// ===============================


playPauseBtn.onclick =
togglePlay;



nextBtn.onclick =
nextSong;



prevBtn.onclick =
previousSong;






// ===============================
// Hover
// ===============================


[prevBtn,nextBtn].forEach(btn=>{


btn.addEventListener(
"mouseenter",
()=>{


gsap.to(btn,{

scale:1.15,

duration:.2

});


});



btn.addEventListener(
"mouseleave",
()=>{


gsap.to(btn,{

scale:1,

duration:.2

});


});


});






// ===============================
// Format Time
// ===============================


function formatTime(seconds){


if(isNaN(seconds))
return "0:00";



let min =
Math.floor(seconds/60);



let sec =
Math.floor(seconds%60);



if(sec<10){

sec="0"+sec;

}



return min+":"+sec;


}






// ===============================
// Init
// ===============================


loadSong();


playPauseBtn.innerHTML =
playIcon;