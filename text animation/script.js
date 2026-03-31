function BreakTheText() {
    var h1 = document.querySelector("h1");
    // h1 ka tag select hogaya hai

    var h1Text = h1.textContent;
    // h1 ke andar jo text hai wo h1Text variable me store ho gaya hai

    var splitText = h1Text.split("");
    // h1Text ke andar jo text hai usko split kar diya hai aur splitText variable me store kar diya hai

    var halfvalue = Math.floor(splitText.length / 2);
    var animateText = "";

    splitText.forEach((char, index) => {
        if (index < halfvalue) {
            animateText += `<span class="a">${char}</span>`;
            // console.log(char);
            // Do something for the first half
        } else {
            // console.log(char);
                animateText += `<span class="b">${char}</span>`;
            // Do something for the second half
        }
    });
    // splitText ke andar jo characters hai unko forEach loop ke through iterate kar diya hai aur har character ko span tag ke andar wrap kar diya hai aur h1 ke andar add kar diya hai 
    h1.innerHTML = animateText;
}

BreakTheText();

gsap.from("h1 .a", {
    opacity: 0,
    y: 50,
    duration:0.3,
    delay: 0.5,
    stagger: 0.15,
})
gsap.from("h1 .b", {
    opacity: 0,
    y: 50,
    duration: 0.3,
    delay: 0.5,
    stagger: -0.15,
})