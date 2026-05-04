const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]


let bannerImage = document.querySelector('.banner-img');
let bannerText = document.querySelector('#banner p');
let imgNumber = 0;

let arrowButtonLeft = document.querySelector('.arrow_left');
arrowButtonLeft.addEventListener('click', function() {
	//console.log('Flèche gauche cliquée');
	imgNumber--;
	if(imgNumber < 0) {
		imgNumber = slides.length - 1;
	}
	bannerImage.src = `./assets/images/slideshow/${slides[imgNumber].image}`;
	bannerText.innerHTML = slides[imgNumber].tagLine;
	updateDots();
});

let arrowButtonRight = document.querySelector('.arrow_right');
arrowButtonRight.addEventListener('click', function() {
	//console.log('Flèche droite cliquée');
	imgNumber++;
	if(imgNumber > slides.length - 1) {
		imgNumber = 0;
	}
	bannerImage.src = `./assets/images/slideshow/${slides[imgNumber].image}`;
	bannerText.innerHTML = slides[imgNumber].tagLine;
	updateDots();
});


let dotsContainer = document.querySelector('.dots');
for (let i = 0; i < slides.length; i++) {
	let newDot = document.createElement("span");
	dotsContainer.appendChild(newDot);
	newDot.classList.add("dot");
	updateDots();
}

function updateDots() {
	let dots = document.querySelectorAll('.dot');
	dots.forEach((dot, index) => {
		if(index === imgNumber) {
			dot.classList.add('dot_selected');
		} else {
			dot.classList.remove('dot_selected');
		}
	});
}
