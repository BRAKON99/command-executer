"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
const ffmpeg_executer_1 = require("./commands/ffmpeg/ffmpeg.executer");
const console_logger_1 = require("./out/console-logger/console-logger");
class App {
    async run() {
        new ffmpeg_executer_1.FfmpegExecuter(console_logger_1.ConsoleLogger.getInstance()).execute();
    }
}
exports.App = App;
const app = new App();
app.run();
