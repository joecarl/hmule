import { Server } from '../objects/Server';

export class ServerList {
	private servers: Server[] = [];

	constructor() {
		console.log('ServerList initialized');
	}

	public addServer(ip: number, port: number, name: string): void {
		const server = new Server(ip, port, name);
		this.servers.push(server);
		console.log(`Added server: ${server.fullIP}`);
	}

	public getServerCount(): number {
		return this.servers.length;
	}

	public process(): void {
		// Periodic check logic here
	}
}
