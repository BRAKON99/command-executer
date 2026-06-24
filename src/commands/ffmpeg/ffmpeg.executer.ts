import { ChildProcessWithoutNullStreams, spawn } from "node:child_process";
import { CommandExecuter } from "../../core/executor/command-executer";
import { ILogger } from "../../core/handlers/stream-logger";
import { ICommandExecFfmpeg, IFfmpegInput } from "./ffmpeg.types";
import { FileService } from "../../core/files/file.service";
import { PromptService } from "../../core/prompt/promts.service";
import { FfmpegBuilder } from "./ffmpeg.builder";
import { StreamHandler } from "../../core/handlers/stream.handler";

export class FfmpegExecuter extends CommandExecuter<IFfmpegInput> {
	private fileService: FileService = new FileService()
	private promptService: PromptService = new PromptService()

	constructor(logger: ILogger) {
		super(logger)
	}

	protected async promtp(): Promise<IFfmpegInput> {
		const width = await this.promptService.input<number>('Ширина', 'number')
		const height = await this.promptService.input<number>('Высота', 'number')
		const path = await this.promptService.input<string>('Путь до файла', 'input')
		const name = await this.promptService.input<string>('Имя файла', 'input')
		return { width, height, path, name }
	}

	protected build({ width, height, path, name }: IFfmpegInput): ICommandExecFfmpeg {
		const output = this.fileService.getFiltPath(path, name, 'mp4');
		const args = (new FfmpegBuilder)
			.input(path)
			.setVideoSize(width, height)
			.output(output);
		return { command: 'ffmpeg', args, output }
	}
	protected spawn({ output, command, args }: ICommandExecFfmpeg): ChildProcessWithoutNullStreams {
		this.fileService.deleteFile(output);
		return spawn(command, args)
	}
	protected proccesStream(stream: ChildProcessWithoutNullStreams, logger: ILogger): void {
		const handler = new StreamHandler(logger);
		handler.proccesOutput(stream);
	}
}