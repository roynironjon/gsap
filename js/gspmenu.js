

var bar = document.querySelector('.bar')
var cross = document.querySelector('.cross')
var overly = document.querySelector('.overly')

var tl = gsap.timeline()

tl.to('.menu',{
    right: 0,
    duration: 1,
})
tl.to('.overly',{
    opacity: 1,
    duration: 1,
})
tl.from('.menu ul li',{
    opacity: 0,
    x: 90,
    stagger: 0.2,
    duration: 0.5,
})

tl.from('.cross i',{
    opacity: 0,
    x: 90,
    duration: 0.5,
})

tl.reverse()

bar.addEventListener('click',()=>{
    tl.play()
})

cross.addEventListener('click',()=>{
    tl.reverse()
})