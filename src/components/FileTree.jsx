import { useState } from "react";

function FileNode({ node, onFileClick, activeFile, depth = 0, search }) {
  const [open, setOpen] = useState(true);

  if (node.type === "folder") {
    const hasMatch =
      !search ||
      JSON.stringify(node).toLowerCase().includes(search.toLowerCase());
    if (!hasMatch) return null;

    return (
      <div>
        <div
          onClick={() => setOpen(!open)}
          style={{ paddingLeft: `${depth * 12}px` }}
          className="cursor-pointer py-1 px-2 text-sm text-muted hover:text-text transition flex items-center gap-2"
        >
          <span>{open ? "▾" : "▸"}</span>
          <span>{node.name}</span>
        </div>

        {open &&
          node.children?.map((child, i) => (
            <FileNode
              key={i}
              node={child}
              onFileClick={onFileClick}
              activeFile={activeFile}
              depth={depth + 1}
              search={search}
            />
          ))}
      </div>
    );
  }

  if (search && !node.name.toLowerCase().includes(search.toLowerCase()))
    return null;

  return (
    <div
      onClick={() => onFileClick(node)}
      style={{ paddingLeft: `${depth * 12 + 18}px` }}
      className={`cursor-pointer py-1 px-2 text-sm transition rounded ${
        activeFile?.name === node.name
          ? "bg-bg text-accent"
          : "text-muted hover:text-text"
      }`}
    >
      {node.name}
    </div>
  );
}

function FileTree({ tree, onFileClick, activeFile, search }) {
  return (
    <aside className="w-64 bg-panel border-r border-border p-3 overflow-y-auto">
      <h3 className="text-xs uppercase tracking-wider text-muted px-2 mb-3">
        Explorer
      </h3>
      {tree.map((node, i) => (
        <FileNode
          key={i}
          node={node}
          onFileClick={onFileClick}
          activeFile={activeFile}
          search={search}
        />
      ))}
    </aside>
  );
}

export default FileTree;