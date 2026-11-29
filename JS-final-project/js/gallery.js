function upDate(previewPic) {
    console.log("upDate triggered for:", previewPic.alt);

    let imageDiv = document.getElementById("image");
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("unDo triggered");

    let imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over or focus on an image below to display here.";
}

function addTabFocus() {
    console.log("onload event triggered: Adding tabindex attributes to images...");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Added tabindex='0' to image " + (i + 1));
    }
}