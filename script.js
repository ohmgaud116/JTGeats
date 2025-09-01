const container = document.querySelector('.grid');
const container2 = document.querySelector('.scroll-container');
const items = document.querySelectorAll('.scroll-items .item');
const video = document.getElementById('foodvideo');
const playPauseButton = document.getElementById('playPauseButton');
const playIcon = document.getElementById('playIcon');
const modal = document.getElementById("dishModal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const fetchdata = async (query = "") => {
    try {
        const url = query 
            ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}` 
            : `https://www.themealdb.com/api/json/v1/1/search.php?s=`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.meals) {
            container.innerHTML = "";

            data.meals.forEach(meal => {
                const dishDiv = document.createElement('div');
                dishDiv.classList.add('card');
                dishDiv.innerHTML = `
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <div class="cardinfo">
                    <h7>${meal.strMeal}</h7>
                    <p class="price">₹190</p>
                    </div>

                    <div class="cardfooter">
                    
                    <button class="timebtn">56-57min</button>
                    <button class="addbtn">+</button>
                    </div>
                `;
                container.appendChild(dishDiv);
            });
        }
    } catch (error) {
        console.error("Error:", error);
    }
};

window.onload = () => {
    fetchdata(); 
};



// Function to scroll left
function scrollLeft() {
    container2.scrollBy({
        left: -220,  
        behavior: 'smooth'
    });
}

// Function to scroll right
function scrollRight() {
    container2.scrollBy({
        left: 220,  
        behavior: 'smooth'
    });
}

// Function to shuffle the items
function shuffleItems() {
    const itemsArray = Array.from(items);

    for (let i = itemsArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [itemsArray[i], itemsArray[j]] = [itemsArray[j], itemsArray[i]];  
    }
    
    const container2 = document.querySelector('.scroll-items');
    container2.innerHTML = '';  
    itemsArray.forEach(item => container2.appendChild(item)); 
}


//video-part
playPauseButton.addEventListener('click', function () {
    if (video.paused) {
        video.play(); 
        playIcon.src = 'pause-icon.png'; 
    } else {
        video.pause(); 
        playIcon.src = 'play-icon.png'; 
        playPauseButton.style.display=" block";
    }
});
video.addEventListener('play',function(){
    playPauseButton.style.display='none';
});
video.addEventListener('pause',function(){
    playPauseButton.style.display='none';
});
video.addEventListener('ended',function(){
    playIcon.src='playIcon';
    playPauseButton.style.display='block';
})



//popup
openBtn.onclick = () => {
  modal.style.display = "flex";

};

closeBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};