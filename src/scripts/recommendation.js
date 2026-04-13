import { loadHeaderNavFooter } from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";
import RandomBook from "./RandomBook.mjs";

loadHeaderNavFooter();

const button = document.querySelector("button");
button.addEventListener('click', () => {
    const dataSource = new ExternalServices();
    const randomBookData = dataSource.getRandomBook();
    const randomEl = document.querySelector("#random");
    const randomBook = new RandomBook(randomBookData, randomEl);
    randomEl.innerHTML = '';
    randomBook.init();
})