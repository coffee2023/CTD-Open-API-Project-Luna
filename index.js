
async function getCoffeeData(){
    try{
        const response = await fetch("https://api.sampleapis.com/coffee/hot");
        const data = await response.json();
        console.log("Coffee Data: ",data);

        const coffees = document.getElementById("container");
        for(let i =0; i<data.length; i++){
            const div = document.createElement("div");
            div.className = "coffee";
            div.innerHTML = `
                <h3>${data[i].title}</h3>  
                <img src="${data[i].image}" alt="${data[i].title}"/>
                <h4>Ingredients</h4>
                <p>${data[i].ingredients}</p>
                
            `;
            coffees.appendChild(div);
        }
    }catch(error){
        console.log(error);
    }
}
getCoffeeData();