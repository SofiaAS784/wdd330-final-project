import ExternalServices from "./ExternalServices.mjs";
import { renderListWithTemplate, setParam } from "./utils.mjs";

function bookCardTemplate(book) {
    return `<li>
    <a href="/book_details/?id=${book.id}">
    <p><strong>${book.name}</strong></p>
    <p><italic>${book.winning_category}</italic></p>
    <img scr="${book.cover}" alt="${book.name} Cover">
    </a>
    <li>
    `
}

export default class List {
    constructor(source, listElement) {
        this.source = source;
        this.listElement = listElement;
    }

    renderList() {
        renderListWithTemplate(bookCardTemplate, this.listElement, this.source);
    }

    async init() {
        this.renderList(this);
    }
}