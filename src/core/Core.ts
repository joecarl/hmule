import { ClientList } from './managers/ClientList';
import { ServerList } from './managers/ServerList';
import { SharedFileList } from './managers/SharedFileList';
import { DownloadQueue } from './managers/DownloadQueue';
import { UploadQueue } from './managers/UploadQueue';

export enum AppState {
	APP_STATE_STARTING = 0,
	APP_STATE_RUNNING,
	APP_STATE_SHUTTINGDOWN,
	APP_STATE_DONE,
}

export class Core {
	private static instance: Core;

	public clientList: ClientList;
	public serverList: ServerList;
	public sharedFiles: SharedFileList;
	public downloadQueue: DownloadQueue;
	public uploadQueue: UploadQueue;

	private app_state: AppState = AppState.APP_STATE_STARTING;

	private constructor() {
		this.clientList = new ClientList();
		this.serverList = new ServerList();
		this.sharedFiles = new SharedFileList();
		this.downloadQueue = new DownloadQueue();
		this.uploadQueue = new UploadQueue();

		this.init();
	}

	public static getInstance(): Core {
		if (!Core.instance) {
			Core.instance = new Core();
		}
		return Core.instance;
	}

	private init() {
		console.log('Core initializing...');
		this.app_state = AppState.APP_STATE_RUNNING;
		console.log('Core running.');
	}

	public isRunning(): boolean {
		return this.app_state === AppState.APP_STATE_RUNNING;
	}
}
