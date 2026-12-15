const contentHeading = document.querySelector("#content-heading")
const contentAuthor = document.querySelector("#content-author")
const contentGenres = document.querySelector("#content-genres")
const contentCategory = document.querySelector("#content-category")
const contentDateOfProduction = document.querySelector("#content-date-of-production")
const contentAverageRating = document.querySelector("#content-average-rating")
const contentNumberOfWatches = document.querySelector("#content-number-of-watches")
const contentLength = document.querySelector("#content-length")
const contentBestSong = document.querySelector("#content-best-song")
const contentNumberOfPages = document.querySelector("#content-number-of-pages")
const contentNumberOfSeasons = document.querySelector("#content-number-of-seasons")
let selectedContentUnit = localStorage.getItem("selectedContentUnit")

const lengthDiv = document.querySelector(".div-lenght")
const bestSongDiv = document.querySelector(".div-best-song")
const numberOfPagesDiv = document.querySelector(".div-number-of-pages")
const numberOfSeasonsDiv = document.querySelector(".div-number-of-seasons")

fetch("json/contentUnits.json")
    .then(response => {
        if (!response.ok)
            throw new Error()
        return response.json()
    })
    .then(savingAndDisplayingData) 
    .catch (errorFunction)


function savingAndDisplayingData(data){
    const unit = data.contentUnits.find(unit => unit.title === selectedContentUnit)
    if (!unit) return

   /*  lengthDiv.style.display = "none"
    numberOfPagesDiv.style.display = "none"
    numberOfSeasonsDiv.style.display = "none"
    bestSongDiv.style.display = "none" */
    console.log(unit.ratings.length)
    contentHeading.textContent = unit.title
    contentAuthor.textContent = unit.author
    contentGenres.textContent = unit.genres.length ? unit.genres.map(g => g.charAt(0) + g.slice(1).toLowerCase()).join(", ") : "Unknown"
    contentCategory.textContent = unit["class-type"]
    contentDateOfProduction.textContent = unit.productionDate.day + "." + unit.productionDate.month + "." + unit.productionDate.year
    contentAverageRating.textContent = unit.ratings.length ? (unit.ratings.reduce((a, b) => a + b, 0) / unit.ratings.length).toFixed(1) : "Not rated yet"
    contentNumberOfWatches.textContent = unit.ratings.length
    contentLength.textContent = unit.length ? Math.floor(unit.length.totalSeconds / 3600) + "h " + Math.floor(unit.length.totalSeconds % 3600 / 60) + "min" : ""
    contentBestSong.textContent = unit.bestSongTitle == null ? "Unknown" : unit.bestSongTitle
    contentNumberOfPages.textContent = unit.numberOfPages === 0 ? "Unknown" : unit.numberOfPages
    contentNumberOfSeasons.textContent = unit.numberOfSeasons === 0 ? "Unknown" : unit.numberOfSeasons
    if (unit["class-type"] === "Musical"){
        lengthDiv.hidden = false
        bestSongDiv.hidden = false
    }
    else if (unit["class-type"] === "Film"){
        lengthDiv.hidden = false
    }
    else if (unit["class-type"] === "Series"){
        numberOfSeasonsDiv.hidden = false
    }
    else if (unit["class-type"] === "Book"){
        numberOfPagesDiv.hidden = false
    }
}

function errorFunction(error) {
    console.error(error)
}