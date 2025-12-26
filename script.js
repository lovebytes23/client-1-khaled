function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️​";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = (10 + Math.random() * 25) + "px";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 20000); // لازم تبقى نفس مدة الأنيميشن
}

setInterval(createHeart, 1200);


// Scroll Reveal
const cards=document.querySelectorAll('.card');
const io=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
},{threshold:0.1});
cards.forEach(card=>io.observe(card));

// Slider
let index=0;
function move(step){
  const slides=document.getElementById('slides');
  const total=slides.children.length;
  index=(index+step+total)%total;
  slides.style.transform=`translateX(-${index*100}%)`;
}

// Audio
function toggleAudio(){
  const a=document.getElementById('audio');
  const w=document.getElementById('wave');
  if(a.paused){a.play();w.style.display='flex';}
  else{a.pause();w.style.display='none';}
}
