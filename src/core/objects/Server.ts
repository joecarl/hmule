// Server TCP flags
export const SRV_TCPFLG_COMPRESSION = 0x00000001;
export const SRV_TCPFLG_NEWTAGS = 0x00000008;
export const SRV_TCPFLG_UNICODE = 0x00000010;
export const SRV_TCPFLG_RELATEDSEARCH = 0x00000040;
export const SRV_TCPFLG_TYPETAGINTEGER = 0x00000080;
export const SRV_TCPFLG_LARGEFILES = 0x00000100;
export const SRV_TCPFLG_TCPOBFUSCATION = 0x00000400;

// Server UDP flags
export const SRV_UDPFLG_EXT_GETSOURCES = 0x00000001;
export const SRV_UDPFLG_EXT_GETFILES = 0x00000002;
export const SRV_UDPFLG_NEWTAGS = 0x00000008;
export const SRV_UDPFLG_UNICODE = 0x00000010;
export const SRV_UDPFLG_EXT_GETSOURCES2 = 0x00000020;
export const SRV_UDPFLG_LARGEFILES = 0x00000100;
export const SRV_UDPFLG_UDPOBFUSCATION = 0x00000200;
export const SRV_UDPFLG_TCPOBFUSCATION = 0x00000400;

export enum ServerPriority {
	SRV_PR_NORMAL = 0,
	SRV_PR_HIGH = 1,
	SRV_PR_LOW = 2,
}

export class Server {
	// Basic properties
	public ip: number = 0;
	public port: number = 0;
	public listName: string = '';
	public description: string = '';
	public dynIP: string = '';

	// Stats
	public files: number = 0;
	public users: number = 0;
	public maxUsers: number = 0;
	public softFiles: number = 0;
	public hardFiles: number = 0;
	public ping: number = 0;
	public failedCount: number = 0;

	// Config
	public preference: ServerPriority = ServerPriority.SRV_PR_NORMAL;

	constructor(ip: number, port: number, listName: string = '') {
		this.ip = ip;
		this.port = port;
		this.listName = listName;
	}

	public get fullIP(): string {
		// Simple conversion, TODO: Real IP string implementation
		return `${(this.ip >> 24) & 0xff}.${(this.ip >> 16) & 0xff}.${(this.ip >> 8) & 0xff}.${this.ip & 0xff}:${this.port}`;
	}

	public addFailedCount(): void {
		this.failedCount++;
	}

	public resetFailedCount(): void {
		this.failedCount = 0;
	}
}
