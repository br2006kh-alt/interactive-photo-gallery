 
function upDate(previewPic) {
  console.log("La souris est sur une image");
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