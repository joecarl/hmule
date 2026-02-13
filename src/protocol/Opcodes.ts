export const EMULE_PROTOCOL = 0x01;
export const EDONKEYVERSION = 0x3c;

// Time conversions (ms)
export const SEC2MS = (sec: number) => sec * 1000;
export const MIN2MS = (min: number) => min * 60 * 1000;
export const HR2MS = (hr: number) => hr * 60 * 60 * 1000;

export const CONNECTION_TIMEOUT = SEC2MS(40);
export const FILEREASKTIME = MIN2MS(29);
export const SERVERREASKTIME = MIN2MS(15);

// OpCodes to be populated as needed
export enum Protocol {
	// Fill this in as we discover them in C++ code
	OP_HELLO = 0x01, // Example
}
