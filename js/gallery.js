var defaultText = "Hover over an image below to display here.";

// Show the hovered/focused photo and its alt text in the preview box
function upDate(previewPic) {
  var previewBox = document.getElementById("image");
  previewBox.style.backgroundImage = "url('" + previewPic.src + "')";
  previewBox.textContent = previewPic.alt;
}

// Put the preview box back to how it started
function unDo() {
  var previewBox = document.getElementById("image");
  previewBox.style.backgroundImage = "";
  previewBox.textContent = defaultText;
}

// Add tabindex to each preview image on page load so keyboard users can reach them
function initGallery() {
  var images = document.querySelectorAll(".preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
  console.log("Gallery ready: " + images.length + " images focusable");
}

window.onload = initGallery;
