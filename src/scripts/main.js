import { loadHeaderNavFooter } from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";
import List from "./List.mjs";
loadHeaderNavFooter();

const dataSource = new ExternalServices();
const yearData = dataSource.getDataByYear('2025');
const displayEl = document.querySelector('#bookYear');
const yearList = new List(yearData, displayEl);
yearList.init();