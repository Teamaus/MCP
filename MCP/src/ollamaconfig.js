"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelServerConfiguration = exports.configuration = void 0;
var fs = require("fs");
exports.configuration = {
    base_url: "http://localhost:11434/api",
    model: "gemma3:27b"
};
var ModelServerConfiguration = /** @class */ (function () {
    function ModelServerConfiguration() {
        this.configuration = exports.configuration;
        if (fs.existsSync("model-server-config.json")) {
            var buffer = fs.readFileSync("model-server-config.json", "utf8");
            this.configuration = JSON.parse(buffer);
        }
    }
    return ModelServerConfiguration;
}());
exports.ModelServerConfiguration = ModelServerConfiguration;
