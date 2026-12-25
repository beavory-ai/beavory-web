export const PLUGINS = [
  {
    id: "workspace", title: "Workspace", plugin: "WorkspacePlugin",
    version: "0.3.0", category: "Tools",
    description: "Read and edit project files, apply patches and run shell commands.",
    guide: "/docs/plugins/workspace-tools", extra: " @beavory/sandbox",
    icon: "M1 3h6v2h8v9H1zM3 7v5h10V7z",
  },
  {
    id: "code-mode", title: "Code Mode", plugin: "CodeModePlugin",
    version: "0.2.0", category: "Tools",
    description: "Let the model discover tools and call several of them in one JavaScript script.",
    guide: "/docs/plugins/code-mode",
    icon: "M4 4h2v2H4v2H2v1h2v2h2v2H4v-2H2V9H0V7h2V6h2zM10 4h2v2h2v1h2v2h-2v2h-2v2h-2v-2h2V9h2V8h-2V6h-2zM7 2h2v12H7z",
  },
  {
    id: "logger", title: "Logger", plugin: "LoggerPlugin",
    version: "0.1.2", category: "Observability",
    description: "Record structured events in the console, in a file or through your own transport.",
    guide: "/docs/plugins/logger",
    icon: "M1 1h14v14H1zM3 3v10h10V3zM4 5h8v1H4zM4 8h8v1H4zM4 11h5v1H4z",
  },
  {
    id: "libsql", title: "libSQL", plugin: "LibsqlStoragePlugin",
    version: "0.1.7", category: "Storage",
    description: "Save conversation history and checkpoints in a local libSQL database.",
    guide: "/docs/integrations/libsql", extra: " libsql@0.5.29",
    icon: "M2 1h10v2h2v12H2zM5 1v5h6V1zM4 9v5h8V9z",
  },
  {
    id: "postgresql", title: "PostgreSQL", plugin: "PostgresqlStoragePlugin",
    version: "0.1.7", category: "Storage",
    description: "Store threads, messages and checkpoints using your PostgreSQL connection.",
    guide: "/docs/integrations/postgresql", extra: " pg",
    icon: "M1 1h14v4H1zM1 6h14v4H1zM1 11h14v4H1zM3 2v2h2V2zM3 7v2h2V7zM3 12v2h2v-2z",
  },
  {
    id: "mongodb", title: "MongoDB", plugin: "MongoDBStoragePlugin",
    version: "0.1.8", category: "Storage",
    description: "Persist threads and checkpoints on a MongoDB deployment with transactions.",
    guide: "/docs/integrations/mongodb", extra: " mongodb",
    icon: "M7 0h2v2h2v2h2v7h-2v2H9v3H7v-3H5v-2H3V4h2V2h2zM7 6v6h2V6z",
  },
];
