const btn = document.getElementById('loveBtn');
const message = document.getElementById('message');

btn.addEventListener('click', () => {
    btn.style.display = 'none';

    for (let i = 0; i < 50; i++) {
        createHeart();
    }

    // نمایش پیام با انیمیشن بعد از 1.5 ثانیه
    setTimeout(() => {
        message.classList.add('active');
    }, 1500);
});

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = '-50px';
    document.body.appendChild(heart);

    let speed = 2 + Math.random() * 3;
    let rotation = Math.random() * 360;

    const fall = setInterval(() => {
        let top = parseFloat(heart.style.top);
        heart.style.top = top + speed + 'px';
        heart.style.transform = rotate($,{rotation},deg);
        rotation += 5;

        if (top > window.innerHeight) {
            heart.remove();
            clearInterval(fall);
        }
    }, 20);
}
