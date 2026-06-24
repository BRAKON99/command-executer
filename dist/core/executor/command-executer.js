"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandExecuter = void 0;
const node_child_process_1 = require("node:child_process");
class CommandExecuter {
    logger;
    constructor(logger) {
        this.logger = logger;
    }
    async execute() {
        const input = await this.promtp();
        const command = this.build(input);
        const stream = this.spawn(command);
        this.proccesStream(stream, this.logger);
    }
}
exports.CommandExecuter = CommandExecuter;
(0, node_child_process_1.spawn)('ffmpeg');
