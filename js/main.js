let searchIn = document.querySelector("#searchInput")
let recipes = document.querySelector("#recipesRow")
let category = document.querySelector("#category")


getRecipes("pasta")


category.addEventListener("change", function () {

    let selectedValue = category.value
    getRecipes(selectedValue)

})


searchIn.addEventListener("input", function () {

    getRecipes(searchIn.value)

})



async function getRecipes(query) {

    try {

        let response = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${query}`)

        let data = await response.json()

        displayRecipes(data.recipes)

    } catch (error) {

        console.log("Error:", error)

    }

}



function displayRecipes(list) {

    let cartona = ""

    for (let i = 0; i < list.length; i++) {

        cartona += `
        <div class="col-md-4">
            <div class="card h-100 shadow">
                <img src="${list[i].image_url}" class="card-img-top">
                <div class="card-body">
                    <h5>${list[i].title}</h5>
                    <p><b>Recipe Id:</b> ${list[i].recipe_id}</p>
                    <p><b>Publisher:</b> ${list[i].publisher}</p>
                </div>
            </div>
        </div>
        `
    }

    recipes.innerHTML = cartona
}