import setDate from "./SetDate.mjs";
import headerScripts from "./header.js";

export function getLocalStorage(key) {
    return JSON.parse(localStorage.getItem(key));
}

export function setLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

export function setParam(keywords) {
    const urlParams = new URLSearchParams();
    urlParams.set('q', keywords);
    const queryString = urlParams.toString();
    console.log(queryString);
    return queryString;
}

export function getParam(param) {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    return urlParams.get(param).replace(".html", "") || urlParams.get(param);
}

export function renderListWithTemplate(template, parentElement, list, position = "afterbegin", clear = false) {
    const htmlStrings = list.map(template);
    if (clear == true) {
        parentElement.innerHTML = "";
    }
    parentElement.insertAdjacentHTML(position, htmlStrings.join(''));
}

export function renderWithTemplate(template, parentElement, data = null, callback = null) {
    parentElement.innerHTML += template;

    if (callback) {
        callback(data);
    }
}

async function loadTemplate(filename) {
    const res = await fetch(`/src/partials/${filename}`);
    return await res.text();
}

export async function loadHeaderNavFooter() {
    const headerTp = await loadTemplate('header.html');
    // const navTp = await loadTemplate('nav.html');
    const footerTp = await loadTemplate('footer.html');

    const headerEL = document.querySelector("#mainHeader");
    // const navEl = document.querySelector("#nav-bar");
    const footerEL = document.querySelector("#mainFooter");

    renderWithTemplate(headerTp, headerEL, null, headerScripts);
    // renderWithTemplate(navTp, navEl);
    renderWithTemplate(footerTp, footerEL, null, setDate);
}