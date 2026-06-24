"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FfmpegExecuter = void 0;
const node_child_process_1 = require("node:child_process");
const command_executer_1 = require("../../core/executor/command-executer");
const file_service_1 = require("../../core/files/file.service");
const promts_service_1 = require("../../core/prompt/promts.service");
const ffmpeg_builder_1 = require("./ffmpeg.builder");
const stream_handler_1 = require("../../core/handlers/stream.handler");
class FfmpegExecuter extends command_executer_1.CommandExecuter {
    fileService = new file_service_1.FileService();
    promptService = new promts_service_1.PromptService();
    constructor(logger) {
        super(logger);
    }
    async promtp() {
        const width = await this.promptService.input('Ширина', 'number');
        const height = await this.promptService.input('Высота', 'number');
        const path = await this.promptService.input('Путь до файла', 'input');
        const name = await this.promptService.input('Имя файла', 'input');
        return { width, height, path, name };
    }
    build({ width, height, path, name }) {
        const output = this.fileService.getFiltPath(path, name, 'mp4');
        const args = (new ffmpeg_builder_1.FfmpegBuilder)
            .input(path)
            .setVideoSize(width, height)
            .output(output);
        return { command: 'ffmpeg', args, output };
    }
    spawn({ output, command, args }) {
        this.fileService.deleteFile(output);
        return (0, node_child_process_1.spawn)(command, args);
    }
    proccesStream(stream, logger) {
        const handler = new stream_handler_1.StreamHandler(logger);
        handler.proccesOutput(stream);
    }
}
exports.FfmpegExecuter = FfmpegExecuter;
