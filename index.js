let input = document.querySelector("input");
let btn = document.querySelector("button");
let result = document.querySelector(".result");


btn.addEventListener("click", async function fetchData() {
    let searchValue = input.value.trim().toLowerCase();

    if (searchValue === "") {
        result.textContent = "Please enter superhero name!";
        return;
    }

    try {
        let res = await fetch("./data.json");
        let data = await res.json();


        let hero = data.superheroes.find(
            (ele) => ele.name.toLowerCase() === searchValue
        );

        if (hero) {
            result.innerHTML = `
                <h2>${hero.name}</h2>
                <img src="${hero.image}" width="200" style="border-radius:10px;margin:10px 0;">
                <p><b>Power:</b> ${hero.superpower}</p>
                <p><b>Abilities:</b> ${hero.abilities.join(", ")}</p>
            `;
        } else {
            result.textContent = "Hero not found!";
        }

    } catch (err) {
        console.log(err);
        result.textContent = "Error fetching data!";
    }

    input.value = "";
});


input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        fetchData();
    }
});