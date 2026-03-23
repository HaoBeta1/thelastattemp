const titles = document.querySelectorAll(".accordion-title");

titles.forEach(title => {

title.addEventListener("click", () => {

const content = title.nextElementSibling;

if(content.style.maxHeight){
content.style.maxHeight = null;
}else{
content.style.maxHeight = content.scrollHeight + "px";
}

});

});

const images = [
"images/anh1.jpg",
"images/anh2.jpg",
"images/anh3.jpg"
];

let index = 0;

const sliderImg = document.getElementById("slider-img");

document.querySelector(".next").onclick = () => {

index++;

if(index >= images.length){
index = 0;
}

sliderImg.src = images[index];

};

document.querySelector(".prev").onclick = () => {

index--;

if(index < 0){
index = images.length - 1;
}

sliderImg.src = images[index];

};








document.addEventListener("DOMContentLoaded", function(){

let index = 1;

const img = document.getElementById("slider-img");

const images = [
img.dataset.img1,
img.dataset.img2,
img.dataset.img3,
img.dataset.img4,
img.dataset.img5,
img.dataset.img6
];

function changeImage(){

img.style.opacity = "0";

setTimeout(function(){

img.src = images[index-1];
img.style.opacity = "1";

},300);

}

document.querySelector(".next").onclick = function(){

index++;

if(index > 6){
index = 1;
}

changeImage();

};

document.querySelector(".prev").onclick = function(){

index--;

if(index < 1){
index = 6;
}

changeImage();

};

});





function openPopup(){
document.getElementById("register-popup").style.display = "flex";
}

function closePopup(){
document.getElementById("register-popup").style.display = "none";
}




function openPopup(){
document.getElementById("register-popup").style.display="flex";
}

function closePopup(){
document.getElementById("register-popup").style.display="none";
}

function submitForm(){
document.getElementById("register-popup").style.display="none";
document.getElementById("success-popup").style.display="flex";
}

function closeSuccess(){
document.getElementById("success-popup").style.display="none";
}