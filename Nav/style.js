var menu = document.querySelector('.nav i');
var close = document.querySelector('.full i');


var tl = gsap.timeline({ paused: true });
 

tl.to('.full', {
    right: 0,
    duration: 0.5,
    // ease: "power2.inOut"
})
tl.from('.full h4', {
    x:150,
    duration: 0.5,
    stagger: 0.3,
    opacity: 0,
    // ease: "power2.inOut"
})
tl.from('.full i', {
   
    duration: 0.5,
    opacity: 0,
    // ease: "power2.inOut"
})  



menu.addEventListener('click', function(){
    tl.play();
})

close.addEventListener('click', function(){
    tl.reverse();
})  

