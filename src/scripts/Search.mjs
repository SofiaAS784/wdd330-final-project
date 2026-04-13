import ExternalServices from "./ExternalServices.mjs";
import SearchResults from "./SearchResults.mjs";
import { setParam } from "./utils.mjs";

export default function search() {
    const searchIn = document.querySelector('#search');
    searchIn.addEventListener('keyup', async (event) => {
        if (event.key === 'Enter') {
            const params = searchIn.value;
            const query = setParam(params);
            if (!query) return;

            const listElement = document.querySelector('.search-results');
            const data = new ExternalServices();
            const source = await data.getResults(query);
            console.log(source);
            const searchResults = new SearchResults(source, listElement);
            searchResults.init();
        }
    })
}