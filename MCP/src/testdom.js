"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var xmldom_1 = require("xmldom");
var xpath = require("xpath");
var xml = "<transactions customer_id=\"1234\">\n  <transaction date=\"202512\">2100</transaction>\n  <transaction date=\"202511\">2000</transaction>\n</transactions>";
var doc = new xmldom_1.DOMParser().parseFromString(xml, "text/xml");
// XPath – שליפה מדויקת
var value = xpath.select1("string(//transaction[@date='202512'])", doc);
console.log(value); // "2100"
