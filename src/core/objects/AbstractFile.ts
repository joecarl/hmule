export class AbstractFile {
	protected fileName: string = '';
	protected fileSize: number = 0;
	protected fileHash: Uint8Array | null = null;
	protected fileType: string = '';

	constructor() {}

	public getFileName(): string {
		return this.fileName;
	}

	public setFileName(name: string): void {
		this.fileName = name;
		// Logic to extract extension/type would go here
		const parts = name.split('.');
		if (parts.length > 1) {
			this.fileType = parts[parts.length - 1];
		}
	}

	public getFileSize(): number {
		return this.fileSize;
	}

	public setFileSize(size: number): void {
		this.fileSize = size;
	}

	public getFileHash(): Uint8Array | null {
		return this.fileHash;
	}

	public setFileHash(hash: Uint8Array): void {
		if (hash.length !== 16) {
			throw new Error('Invalid MD4 hash length');
		}
		this.fileHash = hash;
	}

	public getED2kLink(): string {
		// ed2k://|file|filename|size|hash|/
		if (!this.fileHash) return '';

		const hashHex = Array.from(this.fileHash)
			.map((b) => b.toString(16).padStart(2, '0'))
			.join('')
			.toUpperCase();

		return `ed2k://|file|${this.fileName}|${this.fileSize}|${hashHex}|/`;
	}
}
