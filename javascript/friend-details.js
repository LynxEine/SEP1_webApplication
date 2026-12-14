const friendHeading = document.querySelector("#friend-heading")
const friendRecords = document.querySelector("#friend-records")
const selectedFriend = localStorage.getItem("selectedFriend")

fetch("json/friends.json")
    .then(response => {
        if (!response.ok)
            throw new Error()
        return response.json()
    })
    .then(savingAndDisplayingData)
    .catch(errorFunction)

function savingAndDisplayingData(data) {
    const friend = data.friends.find(friend => friend.username === selectedFriend)
    if (!friend) return

    friendHeading.textContent = friend.username

    if (friend.records.length === 0) {
        const message = document.createElement("p")
        message.textContent = "No records yet."
        friendRecords.append(message)
        return
    }

    for (const record of friend.records) {
        friendRecords.append(createRecordCard(record))
    }
}

function createRecordCard(record){
    const card = document.createElement("article")
    card.className = "record-card"
    card.setAttribute("aria-label", "record info")

    const title=document.createElement("h3")
    title.textContent= record.contentUnit.title
    const rating= document.createElement("p")
    rating.className = "rating"
    rating.setAttribute("aria-label", "rating")
    rating.textContent = record.rating + " "
    const star= document.createElement("img")
    star.src = "images/rating.png"
    star.alt = "star icon"
    rating.append(star)
    const header= document.createElement("div")
    header.className = "record-header"
    header.append(title, rating)

    const reviewHeading= document.createElement("h4")
    reviewHeading.textContent= "Review"
    const reviewText= document.createElement("p")
    reviewText.textContent= record.review
    const review= document.createElement("div")
    review.className = "review"
    review.append(reviewHeading, reviewText)

    const calender= document.createElement("img")
     calender.src = "images/calendar.png"
     calender.alt = "Watch date: "
    const dateText= document.createElement("p")
    dateText.textContent = formatDate(record.watchDate)
    const watchDate= document.createElement("div")
    watchDate.className = "watch-date"
    watchDate.append(calender, dateText)

    card.append(header, review, watchDate)
    return card
}

function formatDate(date) {
    const day = String(date.day).padStart(2, "0")
    const month = String(date.month).padStart(2, "0")
    return `${day}.${month}.${date.year}`
}

function errorFunction(error) {
    console.error(error)
}

