export default function setDate() {
    const year = document.querySelector("#year");
    const today = new Date();
    if (year) {
        year.innerHTML = `${today.getFullYear()}`;
        document.getElementById("lastModified").innerHTML = `Last modified: ${document.lastModified}`;
    }
}