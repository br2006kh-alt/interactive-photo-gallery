 
function addTabIndex() {
  console.log("La page est chargée");
  var images = document.querySelectorAll(".preview");

  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("tabindex ajouté à l'image " + (i + 1));
  }
}

 
function upDate(previewPic) {
  console.log(previewPic.alt);
  console.log(previewPic.src);

  var zone = document.getElementById("image");
  zone.innerHTML = previewPic.alt;
  zone.style.backgroundImage = "url('" + previewPic.src + "')";
}

 
function undo() {
  var zone = document.getElementById("image");
  zone.style.backgroundImage = "url('')";
  zone.innerHTML = "Hover over an image below to display here.";
}