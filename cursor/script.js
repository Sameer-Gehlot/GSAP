var main = document.querySelector("main");
var cursor = document.getElementById("cursor");
var imgDiv = document.getElementById("img");


main.addEventListener("mousemove", function(dets){
    // cursor.style.left = dets.x + "px";
    // cursor.style.top = dets.y + "px";
    gsap.to(".cursor", {
        x: dets.x,
        y: dets.y,
        duration: 0.5,
       
    });
    // console.log(dets.x, dets.y);
    
});

imgDiv.addEventListener("mouseenter", function () {
    // cursor.style.backgroundColor = "transparent";
    cursor.innerHTML = "Explore";
    gsap.to(".cursor", {
        scale: 3,
    })
});

img.addEventListener("mouseleave", function () {
    // cursor.style.backgroundColor = "white";
    cursor.innerHTML = "";
    gsap.to(".cursor", {
        scale: 1,
    })
});
