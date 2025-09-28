var mainImage = document.getElementById("main-image");
var mainsimage = document.getElementById("mainsimage");

function img(e)
{
   
   mainImage.style.display = "flex";
   mainsimage.src = e;
}

function closeImg()
{
    removeEventListener("click", closeImg);
    mainImage.style.display = "none";
    mainsimage.src = "";
}