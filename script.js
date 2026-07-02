console.log("script connected")

// making DIV elements draggable
dragElement(document.getElementById("welcome"));
dragElement(document.getElementById("tryagain"));

// function to make HTML element draggable
function dragElement(element){
    var initialX = 0;
    var initialY = 0;
    var currentX = 0;
    var currentY = 0;

    // check if the element has a special header element
    if (document.getElementById(element.id + "header")) {
        // drag window by header
        document.getElementById(element.id + "header").onmousedown = startDragging;
    } else {
        // drags window by holding on anywhere on the window
        element.onmousedown = startDragging;
    }


    // defining the startDragging function: capturing initial mouse position and set up event listeners
    function startDragging(e) {
        e = e || window.event;
        e.preventDefault();
        // mouse cursor position at startup
        initialX = e.clientX;
        initialY = e.clientY;
        // event listeners for mouse movement
        document.onmouseup = stopDragging;
        document.onmousemove = dragElement;
    }

    // defining the dragElement function: calculating new position of movement based on mouse movement
    function dragElement(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate new cursor position
        currentX = initialX - e.clientX;
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;
        // update element's new position, modifying top and left CSS properties
        element.style.top = (element.offsetTop - currentY)+"px";
        element.style.left = (element.offsetLeft - currentX)+"px";
    }

    // defining the stopDragging function: stopping tracking mouse movement, removing event listeners
    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

// opening and closing window

var welcomeScreen = document.querySelector("#welcome")
var errorScreen = document.querySelector('#tryagain')

// closing window function
function closeWindow(element){
    element.style.display = "none"
}
// opening window function
function openWindow(element){
    element.style.display = "block"
}


var errorScreenClose = document.querySelector('#errorclose')
errorScreenClose.addEventListener("click", function(){
    closeWindow(errorScreen);
})


// captcha


const rightImage = document.querySelectorAll(".rightimage");
const wrongImage = document.querySelectorAll(".wrongimage");
const Refresh = document.getElementById('refresh-btn');
const Verify = document.getElementById('verify-btn');

const Verified = document.querySelector('#verified');
const VerifiedText = document.querySelector('#verifiedtext');

var Captcha = document.querySelector('#captcha');
var TryAgain = document.querySelector('#tryagain');

var welcomeScreenClose = document.querySelector("#welcomeclose")
welcomeScreenClose.addEventListener("click", () =>{
    if (Verified.checkVisibility()){
        closeWindow(welcomeScreen);
    }
});


const captchaOpen = document.getElementById('verifying');
captchaOpen.addEventListener('click', () => {
    if (!Verified.checkVisibility()){
        openWindow(Captcha);
    }
});

function CheckCaptcha(){
    let count = 0;

    rightImage.forEach(img =>{
    if (img.classList.contains('right-clicked')){
        count ++}
    })
    wrongImage.forEach(img =>{
    if(img.classList.contains('wrong-clicked')){
        count --}
    })

    return count;
}

rightImage.forEach(img => {
    img.addEventListener('click',() =>{
        img.classList.toggle('right-clicked');
    });
});

wrongImage.forEach(img => {
    img.addEventListener('click',() =>{
        img.classList.toggle('wrong-clicked');
    });
});


Refresh.addEventListener('click', () =>{
    rightImage.forEach(img => {
        img.classList.remove('right-clicked');
    });
    wrongImage.forEach(img => {
        img.classList.remove('wrong-clicked');
    });
});

Verify.addEventListener('click', () =>{
    if (CheckCaptcha() == 3){
        closeWindow(Captcha);
        Verified.style.display = "block";
        VerifiedText.style.display = "block";
    } else {
        openWindow(TryAgain);
    };
});

// Apps!

var selectedIcon = undefined;

// desktop apps
function selectIcon(element){
    element.classList.add("selected");
    selectedIcon = element
}

function deselectIcon(element){
    element.classList.remove("selected");
    selectedIcon = undefined
}

function handleIconTap(element) {
    if (element.classList.contains("selected")){
        deselectIcon(element);
        openWindow(window); // place-holder
    } else {
        selectIcon(element);
    }
}
const Trash = document.querySelector('#trash')
Trash.addEventListener("click", () => {
    handleIconTap(Trash);
})


// dock apps

function selectBIcon(element){
    element.classList.add("icons-select");
    selectedIcon = element
}

function deselectBIcon(element){
    element.classList.remove("icons-select")
    selectedIcon = undefined
}

function handleIconBTap(element) {
    if (element.classList.contains("icons-select")){
        deselectBIcon(element);
        openWindow(window); // place-holder
    } else {
        selectBIcon(element);
    }
}

const bottomIconE = document.querySelector('#microsoft-edge')
bottomIconE.addEventListener("click", () => {
    handleIconBTap(bottomIconE);
})

const bottomIconF = document.querySelector('#files')
bottomIconF.addEventListener("click", () => {
    handleIconBTap(bottomIconF);
})

const bottomIconS = document.querySelector('#satellite')
bottomIconS.addEventListener("click", () => {
    handleIconBTap(bottomIconS);
})