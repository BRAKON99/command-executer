import { ChildProcessWithoutNullStreams } from "child_process";
import { ILogger } from "./stream-logger";



export class StreamHandler {
	constructor(private logger: ILogger) { }

	proccesOutput(stream: ChildProcessWithoutNullStreams) {
		stream.stdout.on('data', (data: any) => {
			this.logger.log(data.toString())
		});

		stream.stderr.on('data', (data: any) => {
			this.logger.error(data.toString())
		});

		stream.on('close', () => {
			this.logger.end()
		});
	}
}