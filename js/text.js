
function textanimation(){
    var text = document.querySelector(".text");
    var h1text = text.textContent;
    var textSplit = h1text.split("");
    var textlength = textSplit.length/2;

    var clutter = ""

    textSplit.forEach(function(char,nn){
        if(nn < textlength){
            clutter += "<span class='left'>" + char + "</span>";
        } else {
            clutter += "<span class='right'>" + char + "</span>";
        }
    });
    text.innerHTML = clutter;
}

textanimation();



gsap.from(".text span.left", {
    opacity: 0,
    y: 150,
    stagger: 0.5,
    duration: 2
})
gsap.from(".text span.right", {
    opacity: 0,
    y: 150,
    stagger: -0.5,
    duration: 2
})
