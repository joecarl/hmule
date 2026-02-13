# hMule Core Port

This directory contains the TypeScript port of the eMule core logic.

## Structure

- **Core.ts**: The main application container (equivalent to `CemuleApp`).
- **managers/**: Logic controllers for lists and queues (ServerList, ClientList, etc.).
- **objects/**: Data objects (Server, AbstractFile, etc.).
- **net/**: Networking sockets and handlers.
- **Preferences.ts**: Global configuration (`thePrefs`).

## Progress

- [x] Basic Application Skeleton
- [x] Server Object & List Manager
- [x] AbstractFile Object
- [x] Preferences Singleton
- [ ] Socket Implementation
- [ ] Protocol Handling
- [ ] File IO
