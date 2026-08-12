import Editor from "@monaco-editor/react";

function CodeEditor({ file }) {
  if (!file) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-bg text-muted">
        <div className="text-center">
          <p className="text-lg mb-1">No file selected</p>
          <p className="text-sm">Select a file from the explorer to view code</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col bg-bg">
      {/* File header */}
      <div className="h-10 border-b border-border bg-panel px-4 flex items-center text-sm text-muted shrink-0">
        {file.name}
      </div>

      {/* Editor area */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          width="100%"
          path={file.name}                    // ⚡ forces new model per file
          language={file.language || "plaintext"}
          value={file.content ?? ""}          // ⚡ controlled — updates on file switch
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,            // ⚡ handles resize from your drag panels
            wordWrap: "on",
            readOnly: false,
            lineNumbers: "on",
            padding: { top: 12 },
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditor;