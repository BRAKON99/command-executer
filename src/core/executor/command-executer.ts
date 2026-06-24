import { ChildProcessWithoutNullStreams, spawn } from "node:child_process";
import { ILogger } from "../handlers/stream-logger";
import { ICommandExec } from "./command-types";
import { ICommandExecFfmpeg } from "../../commands/ffmpeg/ffmpeg.types";

export abstract class CommandExecuter<Input> {
	constructor(private logger: ILogger) { }

	public async execute() {
		const input = await this.promtp();
		const command = this.build(input);
		const stream = this.spawn(command)
		this.proccesStream(stream, this.logger);
	}

	protected abstract promtp(): Promise<Input>;
	protected abstract build(input: Input): ICommandExec
	protected abstract spawn(command: ICommandExec): ChildProcessWithoutNullStreams
	protected abstract proccesStream(stream: ChildProcessWithoutNullStreams, logger: ILogger): void
}

spawn('ffmpeg')