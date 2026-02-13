export class Preferences {
	private static instance: Preferences;

	// Identity
	public userHash: Uint8Array | null = null;
	public userName: string = 'http://emule-project.net';

	// Connection
	public serverPort: number = 4661;
	public udpPort: number = 4672; // Default
	public maxConnections: number = 500;

	// Directories
	public tempDir: string = './temp';
	public incomingDir: string = './incoming';

	private constructor() {
		// Load from config file (future)
	}

	public static getInstance(): Preferences {
		if (!Preferences.instance) {
			Preferences.instance = new Preferences();
		}
		return Preferences.instance;
	}
}

export const thePrefs = Preferences.getInstance();
