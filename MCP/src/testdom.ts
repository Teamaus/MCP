import { DOMParser } from "xmldom";
import * as xpath from "xpath";

const xml = `<transactions customer_id="1234">
  <transaction date="202512">2100</transaction>
  <transaction date="202511">2000</transaction>
</transactions>`;

const doc = new DOMParser().parseFromString(xml, "text/xml");

// XPath – שליפה מדויקת
const value = xpath.select1(
  "string(//transaction[@date='202512'])",
  doc
);

console.log(value); // "2100"
