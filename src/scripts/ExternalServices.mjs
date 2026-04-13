export default class ExternalServices {
    constructor() {
    }

    async getData(bookId) {
        const url = `https://hapi-books.p.rapidapi.com/book/${bookId}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '09a3bacbd6mshb40c77bddcbf1e7p13200cjsne40233633209',
                'x-rapidapi-host': 'hapi-books.p.rapidapi.com',
                'Content-Type': 'application/json'
            }
        };

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            // return result;
            console.log(result);
        } catch (error) {
            console.error(error);
        }
    }

    async getResults(query) {
        const url = `https://hapi-books.p.rapidapi.com/search/${query}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '09a3bacbd6mshb40c77bddcbf1e7p13200cjsne40233633209',
                'x-rapidapi-host': 'hapi-books.p.rapidapi.com',
                'Content-Type': 'application/json'
            }
        };

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            // return result;
            console.log(result);
        } catch (error) {
            console.error(error);
        }
    }

//     async getDataByYear(year) {
//         const url = `https://hapi-books.p.rapidapi.com/top/${year}`;
//         const options = {
//             method: 'GET',
//             headers: {
//                 'x-rapidapi-key': '09a3bacbd6mshb40c77bddcbf1e7p13200cjsne40233633209',
//                 'x-rapidapi-host': 'hapi-books.p.rapidapi.com',
//                 'Content-Type': 'application/json'
//             }
//         };

//         try {
//             const response = await fetch(url, options);
//             const result = await response.json();
//             // return result;
//             console.log(result);
//         } catch (error) {
//             console.error(error);
//         }
//     }

//     async getDataByGenre(genre) {
//         const url = `https://hapi-books.p.rapidapi.com/week/${genre}`;
//         const options = {
//             method: 'GET',
//             headers: {
//                 'x-rapidapi-key': '09a3bacbd6mshb40c77bddcbf1e7p13200cjsne40233633209',
//                 'x-rapidapi-host': 'hapi-books.p.rapidapi.com',
//                 'Content-Type': 'application/json'
//             }
//         };

//         try {
//             const response = await fetch(url, options);
//             const result = await response.json();
//             // return result;
//             console.log(result);
//         } catch (error) {
//             console.error(error);
//         }
//     }

//     async getDataByMonth(year, month) {
//         const url = `https://hapi-books.p.rapidapi.com/month/${year}/${month}`;
//         const options = {
//             method: 'GET',
//             headers: {
//                 'x-rapidapi-key': '09a3bacbd6mshb40c77bddcbf1e7p13200cjsne40233633209',
//                 'x-rapidapi-host': 'hapi-books.p.rapidapi.com',
//                 'Content-Type': 'application/json'
//             }
//         };

//         try {
//             const response = await fetch(url, options);
//             const result = await response.json();
//             // return result;
//             console.log(result);
//         } catch (error) {
//             console.error(error);
//         }
    //     }
    
    async getRandomBook() {
        const url = 'https://book-recommender1.p.rapidapi.com/recommend/random';
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '09a3bacbd6mshb40c77bddcbf1e7p13200cjsne40233633209',
                'x-rapidapi-host': 'book-recommender1.p.rapidapi.com',
                'Content-Type': 'application/json'
            }
        };

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            console.log(result);
            return result;
        } catch (error) {
            console.error(error);
        }
    }
}