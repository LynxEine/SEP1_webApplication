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
    }
}

function errorFunction(error) {
    console.error(error);
}
