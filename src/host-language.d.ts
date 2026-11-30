declare module '@codemirror/language' {
  // The Obsidian host supplies the language parser at runtime.
  export const syntaxTree: import('notula/obsidian').ObsidianLivePreviewHost['syntaxTree'];
}
