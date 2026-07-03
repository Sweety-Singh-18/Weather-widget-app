const audio = document.getElementById('player');
playing=document.getElementById('play-btn');
function playPause() {
    if(playing.innerHTML==='▶'){
        audio.play();
        playing.innerHTML='❚❚';
    }else{
        if(playing.innerHTML==='❚❚'){
            audio.pause();
            playing.innerHTML='▶';
        }
    }
}

const songs=[
    {src:'audio/OMG-Newjeans.mpeg',
    title: 'OMG',
    artist: 'Newjeans',
    cover: 'cover-page/OMG-cover.jpeg'
    },
    {src:'audio/Hype_boy-Newjeans.mp3',
    title: 'Hype boy',
    artist:'Newjeans',
    cover: 'cover-page/hypeboy-cover.jpeg'
    },
    {src:'audio/Ditto-Newjeans.mp3',
    title: 'Ditto',
    artist:'Newjeans',
    cover: 'cover-page/ditto-cover.jpeg'
    },
    {src:'audio/Seoul_city-Jennie.mp3',
    title: 'Seoul city',
    artist:'Jennie',
    cover: 'cover-page/seoul_city-cover.jpeg'
    },
    {src:'audio/iffy iffy.mp3',
    title: 'iffy-iffy',
    artist:'LE SSERAFIM',
    cover: 'cover-page/iffy-iffy-cover page.jpeg'
    }
]
let index=0;
curTitle=document.getElementById('song-title');
curArtist=document.getElementById('artist');
curCover=document.getElementById('cover-page-js');

document.getElementById('prev-btn').onclick = function() {
    index--;
    if (index<0){
        index=songs.length-1;
    }
    audio.src=songs[index].src;
    curTitle.innerHTML=songs[index].title;
    curArtist.innerHTML=songs[index].artist;
    curCover.src=songs[index].cover;
    // audio.play();
    playPause();
}
document.getElementById('next-btn').onclick = function() {
    index++;
    if (index==songs.length){
        index=0;
    }
    audio.src=songs[index].src;
    curTitle.innerHTML=songs[index].title;
    curArtist.innerHTML=songs[index].artist;
    curCover.src=songs[index].cover;
    // audio.play();
    playPause();
}
document.getElementById('seek-bar').value = 0;
function formatTime(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}`;
}
audio.addEventListener('timeupdate', function() {
    document.getElementById('current-time').innerHTML =formatTime(audio.currentTime);
    document.getElementById('seek-bar').value = audio.currentTime;
})

document.getElementById('seek-bar').addEventListener('input', function() {
    audio.currentTime = this.value;})

audio.addEventListener('loadedmetadata', function() {
    document.getElementById('seek-bar').max = audio.duration;
});

