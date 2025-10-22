
async function getItalianRecipies(){
    const americanContainer = document.getElementById("americanContainer");
    americanContainer.style.display = "none";
    const italianContainer = document.getElementById("container");
    italianContainer.style.display = "grid";
    try{
        const response = await fetch("https://api.sampleapis.com/recipes/recipes");
        const data = await response.json();
        console.log("Recipes: ",data);

        const coffees = document.getElementById("container");
        for(let i =0; i<data.length; i++){
            if(data[i].cuisine !== "Italian"){
                continue;
            }

            const div = document.createElement("div");
            div.className = "recipe";
            div.innerHTML = `
                <img src="${data[i].photoUrl}" alt="${data[i].title}"/>
                <h3>${data[i].title}</h3>  
                <h4>Cuisine: ${data[i].cuisine}</h4>
                <a href="${data[i].source}" target="_blank">
                    <input type="button" value="Get Recipe">
                </a>
            `;
            coffees.appendChild(div);
        }
    }catch(error){
        console.log(error);
    }
}
async function getAmericanRecipies(){
    const italianContainer = document.getElementById("container");
    italianContainer.style.display = "none";
    const americanContainer = document.getElementById("americanContainer");
    americanContainer.style.display = "grid";
    try{
        const response = await fetch("https://api.sampleapis.com/recipes/recipes");
        const data = await response.json();
        console.log("Recipes: ",data);

        const coffees = document.getElementById("americanContainer");
        for(let i =0; i<data.length; i++){
            if(data[i].cuisine !== "American"){
                continue;
            }

            const div = document.createElement("div");
            div.className = "recipe";
            div.innerHTML = `
                <img src="${data[i].photoUrl}" alt="${data[i].title}"/>
                <h3>${data[i].title}</h3>  
                <h4>Cuisine: ${data[i].cuisine}</h4>
                <a href="${data[i].source}" target="_blank">
                    <input type="button" value="Get Recipe">
                </a>
            `;
            coffees.appendChild(div);
        }
    }catch(error){
        console.log(error);
    }
}

const mexicanRecipiesButton = document.getElementById("italian");
mexicanRecipiesButton.addEventListener("click", getItalianRecipies);

const italianRecipiesButton = document.getElementById("american");
italianRecipiesButton.addEventListener("click", getAmericanRecipies);

