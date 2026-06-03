const heart = document.getElementById("heart");
const scene = document.getElementById("scene");

let words = [];

/* قلب */
for(let i=0;i<80;i++){
    let span = document.createElement("span");
    span.className = "word";
    span.innerText = "I love you";
    heart.appendChild(span);
    words.push({ el:span, t:Math.random()*Math.PI*2 });
}

function animate(){
    words.forEach(obj=>{
        obj.t += 0.02;

        let x = 16 * Math.pow(Math.sin(obj.t),3);
        let y =
        13*Math.cos(obj.t)
        -5*Math.cos(2*obj.t)
        -2*Math.cos(3*obj.t)
        -Math.cos(4*obj.t);

        obj.el.style.left =
        (window.innerWidth/2 + x*12) + "px";

        obj.el.style.top =
        (window.innerHeight/2 - y*12) + "px";
    });

    requestAnimationFrame(animate);
}
animate();

/* بعد قلب */
setTimeout(()=>{

    // 💜 قلب آروم محو میشه
    heart.style.opacity = "0";
    heart.style.transform = "scale(0.8)";

    // بعد از محو کامل → صحنه بیاد
    setTimeout(()=>{
        heart.style.display = "none";
        scene.classList.remove("hide");
    }, 2500);

},6000);

/* ماه */
const moon = document.querySelector(".moon");

let opened = false;

moon.addEventListener("click", ()=>{

    scene.classList.add("open");

    const moonRect = moon.getBoundingClientRect();
    const letter = document.getElementById("letter");
    const letterRect = letter.getBoundingClientRect();

    // 📏 ساخت خط نور بین ماه و نامه
    const line = document.createElement("div");
    line.className = "moon-line";

    const x1 = moonRect.left + moonRect.width / 2;
    const y1 = moonRect.top + moonRect.height / 2;

    const x2 = letterRect.left + letterRect.width / 2;
    const y2 = letterRect.top + letterRect.height / 2;

    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    line.style.width = length + "px";
    line.style.left = x1 + "px";
    line.style.top = y1 + "px";
    line.style.transform = `rotate(${angle}deg)`;

    document.body.appendChild(line);

    // حذف خط بعد از انیمیشن
    setTimeout(()=>{
        line.remove();
    }, 1000);

    // ✍️ شروع تایپ فقط یک بار
    if(!opened){
        typeWriter();
        opened = true;
    }
});
/* تایپ */




const text =
`You are even more beautiful and cuter than this moon.
If the moon could talk,
it would probably be jealous of you.
Don’t forget…
I will always love you so much.
My little moon🤍.`;

let i = 0;

const speed = 35;

function typeWriter(){

    if(i < text.length){

        let char = text.charAt(i);

        document.getElementById("message").innerHTML += char;

        i++;

        // 💜 مکث‌های احساسی
        let delay = speed;

        if(char === ".") delay = 450;
        if(char === ",") delay = 200;
        if(char === "\n") delay = 600;

        // 💫 مکث روی کلمات مهم
        const lastWords = text.slice(i-10, i).toLowerCase();
        if(lastWords.includes("love")) delay = 500;
        if(lastWords.includes("moon")) delay = 420;

        setTimeout(typeWriter, delay);
    }
    else {

    const letter = document.getElementById("letter");
    const moon = document.querySelector(".moon");

    const rect = letter.getBoundingClientRect();
    const moonRect = moon.getBoundingClientRect();

    const startX = rect.left + rect.width/2;
    const startY = rect.top + rect.height/2;

    const endX = moonRect.left + moonRect.width/2;
    const endY = moonRect.top + moonRect.height/2;

    // 💜 اول واکنش ماه
    moon.classList.add("moon-breathe");

    // 💜 تبدیل نامه به ذرات
    for(let i = 0; i < 35; i++){

        setTimeout(()=>{

            const p = document.createElement("div");
            p.className = "purple-particle";
            document.body.appendChild(p);

            // شروع از داخل نامه با پخش تصادفی
            const offsetX = (Math.random() - 0.5) * rect.width;
            const offsetY = (Math.random() - 0.5) * rect.height;

            p.style.left = startX + offsetX + "px";
            p.style.top = startY + offsetY + "px";

            requestAnimationFrame(()=>{

                // حرکت به سمت ماه
                p.style.left = endX + "px";
                p.style.top = endY + "px";
                p.style.opacity = "0";
                p.style.transform = "scale(0.2)";

            });

            setTimeout(()=>p.remove(), 1300);

        }, i * 60);
    }

    // 💌 نامه کامل محو
    setTimeout(()=>{
        letter.style.opacity = "0";
        letter.style.transform = "scale(0.7)";
    }, 600);

    return;
}
}
function sendEnergyToLetter(){

    const moon = document.querySelector(".moon");
    const letter = document.getElementById("letter");

    if(!moon || !letter) return;

    const moonRect = moon.getBoundingClientRect();
    const letterRect = letter.getBoundingClientRect();

    for(let i = 0; i < 40; i++){

        setTimeout(() => {

            const particle = document.createElement("div");
            particle.className = "energy-particle";
            document.body.appendChild(particle);

            // شروع از ماه
            particle.style.left = (moonRect.left + moonRect.width/2) + "px";
            particle.style.top = (moonRect.top + moonRect.height/2) + "px";

            // بعد از یک فریم → حرکت به سمت نامه
            requestAnimationFrame(() => {

                particle.style.left = (letterRect.left + letterRect.width/2) + "px";
                particle.style.top = (letterRect.top + letterRect.height/2) + "px";

                particle.style.transform = "scale(0.2)";
                particle.style.opacity = "0";
            });

            // حذف
            setTimeout(() => {
                particle.remove();
            }, 1200);

        }, i * 40);
    }
}
