
// var tl = gsap.timeline()

// tl.from("h2",{
//     y: -30,
//     duration: 1,
//     opacity:0,
//     delay: 0.5
// })

// tl.from(".nav-links li",{
//     y: -30,
//     duration: 1,
//     opacity:0,
//     delay: 0.5,
//     stagger: 0.2
// })

// tl.from(".hero-banner h1",{
//     y: -30,
//     duration: 1,
//     opacity:0,
//     delay: 0.5,
//     scale: 0.3,
//     rotate: 15
// })




// tl.from(".text-section h3",{
//     y: 30,
//     duration: 1,
//     opacity:0,
//     delay: 0.5
// })
// gsap.to(".text-section h3",{
//     transform: "translateX(-80%)",
//     scrollTrigger: {
//         trigger: ".text-section", 
//         scroller: "body",
//         start: "top 0%",
//         end: "top -180%",
//         scrub: true,
//         pin: true
//     }
// })


var main = document.querySelector(".mouse")
var circle = document.querySelector(".cursor")

main.addEventListener("mousemove", function(dets){
    gsap.to(circle,{
        x: dets.x,
        y: dets.y,
        duration: 0.3
    })
})