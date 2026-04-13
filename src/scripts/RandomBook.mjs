import { renderWithTemplate } from "./utils.mjs";

function bookDetailsTemplate(book) {
    return `<li>
    <a href="/book_details/?id=${book.id}">
    <p><strong>${book.title}</strong></p>
    <p>By ${book.author}</p>
    <img scr="${book.coverImage}" alt="${book.title} Cover">
    <p>${book.description}</p>
    </a>
    <li>
    `
}

export default class RandomBook {
    constructor(dataSource, parentEl) {
        this.dataSource = dataSource;
        this.parentEl = parentEl;
    }

    renderBookDetails() {
        renderWithTemplate(bookDetailsTemplate(this.dataSource), this.parentEl)
    }

    async init() {
        this.renderBookDetails();
    }
}