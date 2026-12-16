//array containing all book objects
let library = [new Book('The dune', 'whoever', 455, true), new Book('The whatever', 'whoever', 999, false)]
//funcs setup
//Book constructor func
function Book(title, author, pages, read) {
    this.title = title 
    this.author = author
    this.pages = pages
    this.read = read
    this.id = crypto.randomUUID()
}
//add changeStatus (read status) as a method, which toggles/inverses the value of read property in the array
Book.prototype.changeStatus = function() {
    this.read = !this.read
}
//uses constructor then pushes the new book object and pass it to displayLastBook func
function addToLibrary(title, author, pages, read) {
    const bookObj = new Book(title, author, pages, read)
    library.push(bookObj)
    displayLastBook(bookObj)
}
//uses multiple funcs to create elements and containers then append them into the display, displaying elements
function displayLastBook(bookObj) {
    //creating containers and elements
    const containers = containerCreation()
    const displayDetails = displayCreation(bookObj)
    const displayActions = actionsCreation(bookObj, containers.book, displayDetails.displayReadStatus)
    //appending process
    containers.bookDetails.append(displayDetails.displayTitle, displayDetails.displayAuthor, displayDetails.displayPages, displayDetails.displayReadStatus)
    containers.bookActions.append(displayActions.removeBook, displayActions.changeStatus)
    containers.book.append(containers.bookDetails, containers.bookActions)
    books.append(containers.book)
}
//does starting operations for the web (directly after loading the web), for now, all it does is just load books already registered
function startOperations(library) {
    library.forEach(bookObj => displayLastBook(bookObj))
}

function containerCreation() {
    const book = document.createElement('div')
    book.classList.add('book')
    const bookDetails = document.createElement('div')
    bookDetails.classList.add('book-details')
    const bookActions = document.createElement('div')
    bookActions.classList.add('book-actions')

    return {
        book,
        bookDetails,
        bookActions
    }
}
function displayCreation(bookObj) {
    const displayTitle = document.createElement('div')
    displayTitle.classList.add('display-title')
    displayTitle.textContent = bookObj.title

    const displayAuthor = document.createElement('div')
    displayAuthor.classList.add('display-author')
    displayAuthor.textContent = `by ${bookObj.author}`
    
    const displayPages = document.createElement('div')
    displayPages.classList.add('display-pages')
    displayPages.textContent = `${bookObj.pages} pages`
    
    const displayReadStatus = document.createElement('div')
    displayReadStatus.classList.add('display-readStatus')
    bookObj.read ? displayReadStatus.classList.add('read') : displayReadStatus.classList.add('not-read')
    displayReadStatus.textContent = bookObj.read ? 'read' : 'not yet read'

    return {
        displayTitle,
        displayAuthor,
        displayPages,
        displayReadStatus
    }
}
function actionsCreation(bookObj, book, displayReadStatus) {
    const removeBook = document.createElement('button')
    removeBook.classList.add('remove')
    removeBook.addEventListener('click', ()=> {
        //remove from display
        book.remove()
        //remove from array
        const index = library.findIndex(el=> el.id === bookObj.id)
        library.splice(index,1)
    })

    const changeStatus = document.createElement('button')
    changeStatus.classList.add('change-Status')
    changeStatus.addEventListener('click', ()=> {
        //change in array
        bookObj.changeStatus()
        //change in display
        displayReadStatus.classList.toggle('read')
        displayReadStatus.classList.toggle('not-read')
        displayReadStatus.textContent = bookObj.read ? 'read' : 'not yet read'
    })
    return {
        changeStatus,
        removeBook
    }
}

//---------
//main code
//---------

const form = document.querySelector('form')
const submitBtn = document.querySelector('#submit-form')
const books = document.querySelector('.books')

startOperations(library)

submitBtn.addEventListener('click', (e)=> {
    e.preventDefault()
    const title = document.querySelector('#input-title')
    const author = document.querySelector('#input-author')
    const pages = document.querySelector('#input-pages')
    const readStatus = document.querySelector('input[name="read-status"]:checked')

    addToLibrary(title.value, author.value, +pages.value, readStatus.value === 'true')

    form.reset()
})

