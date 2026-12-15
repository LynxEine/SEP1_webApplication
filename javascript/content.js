fetch("json/contentUnits.json")
    .then(response => {
        if (!response.ok)
            throw new Error()
        return response.json()
    })
    .then(savingData) 
    .catch (errorFunction)

function savingData(data){
    const contentUnits = data.contentUnits;
    const contentTable = document.querySelector("table")

    contentUnits.sort((a, b) => a.title.localeCompare(b.title));


    for (const unit of contentUnits){
        const tableRow = document.createElement("tr")
        tableRow.tabIndex = 0;  

        const titleData = document.createElement("td")
        titleData.textContent = unit.title

        const typeData = document.createElement("td")
        typeData.textContent = unit["class-type"];

        const genresData = document.createElement("td")
        genresData.textContent = unit.genres.length ? unit.genres.map(g => g.charAt(0) + g.slice(1).toLowerCase()).join(", ") : "Unknown";

        const averageRatingData = document.createElement("td")
        const ratings = unit.ratings;
        averageRatingData.textContent = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : "Not rated yet";

        tableRow.append(titleData, typeData, genresData, averageRatingData);
        contentTable.append(tableRow);

        tableRow.addEventListener("click", () => clickTableRow(unit.title))

        tableRow.addEventListener("keyup", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                clickTableRow(unit.title)
            }
        })

        function clickTableRow(unit){
            localStorage.setItem("selectedContentUnit", unit)
            window.open("content-details.html", "_self")
        }
    }
}

function errorFunction(error) {
    console.error(error);
}


function search(){
    const searchValue = searchBar.value.trim().toLowerCase();
    const rows = document.querySelectorAll("table tr:not(:first-child):not(.no-results-message)")
    const noResults = document.querySelector(".no-results-message")
    let results = 0;
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchValue)){
            row.style.display = "";  
            results +=1;
        } else{
            row.style.display ="none"
        }
    })
    if (results == 0){
        noResults.style.display = "table-row";
    } else {
        noResults.style.display = "none"
    }
}

const searchBar = document.querySelector(".search-bar")
const searchIcon = document.querySelector(".search-icon")
searchBar.addEventListener("input", search)   
searchIcon.addEventListener("click", search) 
searchIcon.addEventListener("keydown", e => { 
    if (e.key == "Enter") search()
})


