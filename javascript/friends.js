console.log('friends.js loaded');


const searchBar = document.querySelector(".search-bar")
const searchIcon = document.querySelector(".search-icon")
const tableBody = document.querySelector("tbody")
const noResults = document.querySelector(".no-results-message")

fetch("json/friends.json")   
    .then(response => {
        if (!response.ok)
            throw new Error()
        return response.json()
    })
    .then(savingData)
    .catch(errorFunction)

function savingData(data){
    const friends= data.friends

    friends.sort((a,b)=> a.username.localeCompare(b.username))

    for (const friend of friends) {
        const tableRow = document.createElement("tr")
        tableRow.tabIndex = 0

        const nameData = document.createElement("td")
        nameData.textContent = friend.username

        const recordsData = document.createElement("td")
        recordsData.textContent = friend.records.length

        tableRow.append(nameData, recordsData)
        noResults.before(tableRow)

        tableRow.addEventListener("click", ()=> clickTabelRow(friend.username))
        tableRow.addEventListener("keydown", e=>{
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                clickTabelRow(friend.username)
            }
        })
    }

}

function clickTabelRow(username){
    localStorage.setItem("selectedFriend", username)
    window.open("friend-details.html", "_self")
}

function errorFunction(error){
    console.error(error)
}

function search(){
    const searchValue= searchBar.value.trim().toLowerCase()
    const rows= document.querySelectorAll("tbody tr:not(.no-results-message)")
    let results = 0
    rows.forEach(row => {
        const name = row.cells[0].textContent.toLowerCase()
        if (name.includes(searchValue)) {
            row.style.display = ""
            results += 1
        } else {
            row.style.display = "none"
        }
    })
    noResults.style.display = results == 0 ? "table-row" : "none"
}


searchBar.addEventListener("input", search)
searchIcon.addEventListener("click", search)
searchIcon.addEventListener("keydown", e => {
    if (e.key == "Enter") search()
})