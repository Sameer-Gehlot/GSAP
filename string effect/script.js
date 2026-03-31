let path = `M 10 80 Q 1000 80 1200 80`
let finalpath = `M 10 80 Q 1000 80 1200 80`

let str = document.querySelector(".string")

str.addEventListener("mousemove", function (dets) {

    path = `M 10 80 Q ${dets.offsetX} ${dets.offsetY} 1200 80`

    gsap.to("svg path", {
        attr: { d: path },
        duration: 1,
        ease: "elastic.out(1, 0.3)"
    })
})

str.addEventListener("mouseleave", function (dets) {

    gsap.to("svg path", {
        attr: { d: finalpath },
        duration: 1,
        ease: "elastic.out(1, 0.3)"
    })
}) 