import { renderListWithTemplate } from "./utils.mjs";

function bookCardTemplate(book) {
    return `<li>
    <a href="/book_details/?id=${book.id}">
    <p><strong>${book.title}</strong></p>
    <p><italic>${book.author}</italic></p>
    <img scr="${book.smallImageURL}" alt="${book.title} Cover">
    <p>Rating: ${book.rating} ☆</p>
    <p>Year: ${book.publicationYear}</p>
    </a>
    <li>
    `
}

export default class SearchResults {
    constructor(source, listElement) {
        this.source = source;
        this.listElement = listElement;
    }

    renderList() {
        renderListWithTemplate(bookCardTemplate, this.listElement, this.source.preview);
    }

    async init() {
        window.location.href = '/src/search/index.html';
        this.renderList(this);
    }
}