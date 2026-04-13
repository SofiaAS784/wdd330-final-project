import { setLocalStorage, getLocalStorage, renderWithTemplate} from "./utils.mjs";

function bookDetailsTemplate(book) {
    return `<li>
    <a href="/book_details/?id=${book.id}">
    <p><strong>${book.name}</strong></p>
    <p><italic>${book.winning_category}</italic></p>
    <img scr="${book.cover}" alt="${book.name} Cover">
    </a>
    <li>
    `
}

export default class BookDetails {
    constructor(bookId, dataSource) {
        this.bookId = bookId;
        this.book = [];
        this.dataSource = dataSource;
    }

    renderBookDetails() {
        renderWithTemplate(bookDetailsTemplate(this.book), parentEl)
    }

    async init() {
        this.book = await this.dataSource.findProductById(this.productId);
        this.RenderBookDetails();
    }
}