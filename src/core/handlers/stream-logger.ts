export interface ILogger {
	log(...args: any[]): void;
	error(...args: any[]): void;
	end(): void
}