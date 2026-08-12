import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CodeEditor from "../components/CodeEditor";
import ReviewPanel from "../components/ReviewPanel";
import { trackActivity } from "../utils/activity";
import { reviewCode, trackActivityAPI, importGitHubRepo } from "../api";

const detectLanguage = (fileName) => {
  const ext = fileName.split(".").pop().toLowerCase();
  const map = {
    js: "javascript", jsx: "javascript", ts: "typescript", tsx: "typescript",
    py: "python", java: "java", cpp: "cpp", c: "c", cs: "csharp",
    go: "go", rs: "rust", rb: "ruby", php: "php",
    html: "html", css: "css", json: "json", md: "markdown",
  };
  return map[ext] || "plaintext";
};

const buildTree = (files) => {
  const root = {};
  files.forEach((file) => {
    const parts = file.name.split("/");
    let current = root;
    parts.forEach((part, i) => {
      if (i === parts.length - 1) {
        current[part] = { __file: file };
      } else {
        if (!current[part]) current[part] = {};
        current = current[part];
      }
    });
  });
  return root;
};

function TreeNode({ name, node, depth, onFileClick, activeFile, expanded, setExpanded }) {
  if (node.__file) {
    const file = node.__file;
    return (
      <div
        onClick={() => onFileClick(file)}
        style={{ paddingLeft: `${depth * 14 + 8}px` }}
        className={`group flex items-center gap-1.5 py-1 text-sm cursor-pointer rounded transition ${
          activeFile?.name === file.name
            ? "bg-bg text-accent"
            : "text-muted hover:text-text hover:bg-bg/50"
        }`}
      >
        <span className="text-xs">📄</span>
        <span className="truncate">{name}</span>
      </div>
    );
  }

  const path = `${depth}-${name}`;
  const isOpen = expanded[path] !== false;

  return (
    <div>
      <div
        onClick={() => setExpanded({ ...expanded, [path]: !isOpen })}
        style={{ paddingLeft: `${depth * 14 + 4}px` }}
        className="flex items-center gap-1 py-1 text-sm text-muted hover:text-text cursor-pointer rounded transition"
      >
        <span className="text-xs">{isOpen ? "▾" : "▸"}</span>
        <span className="text-xs">📁</span>
        <span className="truncate">{name}</span>
      </div>

      {isOpen && (
        <div>
          {Object.entries(node).map(([childName, childNode]) => (
            <TreeNode
              key={childName}
              name={childName}
              node={childNode}
              depth={depth + 1}
              onFileClick={onFileClick}
              activeFile={activeFile}
              expanded={expanded}
              setExpanded={setExpanded}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- GitHub Import Modal ---------------- */
function GitHubImportModal({ isOpen, onClose, onImport, importing, importError }) {
  const [url, setUrl] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) onImport(url.trim());
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-panel border border-border rounded-2xl p-6 w-full max-w-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-2">Import from GitHub</h2>
        <p className="text-sm text-muted mb-5">
          Paste a public GitHub repository URL to import all code files into your workspace.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/owner/repo"
            disabled={importing}
            autoFocus
            className="w-full bg-bg border border-border rounded-lg px-4 py-2.5 text-sm text-text placeholder:text-muted outline-none focus:border-accent transition disabled:opacity-50"
          />

          {importError && (
            <div className="mt-3 bg-red-950/40 border border-red-800/40 text-red-300 text-sm px-3 py-2 rounded">
              {importError}
            </div>
          )}

          <div className="flex gap-3 mt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={importing}
              className="flex-1 border border-border text-text text-sm font-medium py-2.5 rounded-lg hover:bg-bg transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={importing || !url.trim()}
              className="flex-1 bg-accent text-black text-sm font-medium py-2.5 rounded-lg hover:opacity-90 transition disabled:opacity-40"
            >
              {importing ? "Importing..." : "Import Repo"}
            </button>
          </div>
        </form>

        <p className="text-xs text-muted mt-4">
          Only public repos supported. Files &gt; 500KB and folders like <code>node_modules</code> are skipped. Max 100 files.
        </p>
      </div>
    </div>
  );
}

function Workspace() {
  const [files, setFiles] = useState([]);
  const [activeFile, setActiveFile] = useState(null);
  const [search, setSearch] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [currentReview, setCurrentReview] = useState(null);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState({});

  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState("");
  const [importInfo, setImportInfo] = useState("");

  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [reviewWidth, setReviewWidth] = useState(420);
  const dragging = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (dragging.current === "sidebar") {
        const newWidth = e.clientX;
        if (newWidth > 180 && newWidth < 500) setSidebarWidth(newWidth);
      } else if (dragging.current === "review") {
        const newWidth = window.innerWidth - e.clientX;
        if (newWidth > 300 && newWidth < 700) setReviewWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      dragging.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const startDrag = (which) => {
    dragging.current = which;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  const handleFileUpload = async (event) => {
    const uploaded = Array.from(event.target.files);
    if (!uploaded.length) return;

    const codeExtensions = [
      "js", "jsx", "ts", "tsx", "py", "java", "cpp", "c", "cs",
      "go", "rs", "rb", "php", "html", "css", "json", "md", "txt",
      "vue", "svelte", "sql", "sh", "yml", "yaml", "xml"
    ];

    const validFiles = uploaded.filter((file) => {
      const ext = file.name.split(".").pop().toLowerCase();
      return codeExtensions.includes(ext) && file.size < 500000;
    });

    if (!validFiles.length) {
      setError("No valid code files found.");
      return;
    }

    const newFiles = await Promise.all(
      validFiles.map(async (file) => {
        const content = await file.text();
        return {
          name: file.webkitRelativePath || file.name,
          type: "file",
          language: detectLanguage(file.name),
          content,
        };
      })
    );

    setFiles((prev) => [...prev, ...newFiles]);
    setError("");
    event.target.value = "";
  };

  const handleGitHubImport = async (url) => {
    setImporting(true);
    setImportError("");
    setError("");

    try {
      const result = await importGitHubRepo(url);

      if (!result.success || !result.files) {
        setImportError(result.error || "Failed to import repo. Check the URL.");
        setImporting(false);
        return;
      }

      if (!result.files.length) {
        setImportError("No code files found in that repository.");
        setImporting(false);
        return;
      }

      setFiles((prev) => [...prev, ...result.files]);
      setImportInfo(
        `Imported ${result.total_loaded} files from ${result.repo}${
          result.truncated ? " (truncated to 100)" : ""
        }`
      );
      setGithubModalOpen(false);
      setImporting(false);

      setTimeout(() => setImportInfo(""), 5000);
    } catch (err) {
      setImportError(
        err.message.includes("fetch")
          ? "Cannot reach server. Is n8n running?"
          : err.message
      );
      setImporting(false);
    }
  };

  const handleFileClick = (file) => {
    setActiveFile(file);
    setCurrentReview(null);
    setError("");
    trackActivity();

    const userId = localStorage.getItem("codepulse_user_id");
    if (userId) {
      trackActivityAPI(userId, "file_opened").catch(() => {});
    }
  };

  const handleRunReview = async () => {
    if (!activeFile) return;

    setReviewing(true);
    setError("");
    setCurrentReview(null);

    const userId = localStorage.getItem("codepulse_user_id");
    if (!userId) {
      setError("Please login again");
      setReviewing(false);
      return;
    }

    try {
      const result = await reviewCode({
        user_id: userId,
        repo_id: "22222222-2222-2222-2222-222222222222",
        file_name: activeFile.name,
        language: activeFile.language,
        code: activeFile.content,
      });

      if (result.success && result.review) {
        const review = result.review;
        setCurrentReview({
          score: review.score,
          summary: review.summary || "Review completed",
          bugs: typeof review.bugs === "string" ? JSON.parse(review.bugs) : review.bugs || [],
          security: typeof review.security === "string" ? JSON.parse(review.security) : review.security || [],
          suggestions: typeof review.suggestions === "string" ? JSON.parse(review.suggestions) : review.suggestions || [],
        });
      } else {
        setError("Review failed. Please try again.");
      }
    } catch (err) {
      setError("Cannot connect to server. Is n8n running?");
    } finally {
      setReviewing(false);
    }
  };

  const filteredFiles = search
    ? files.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()))
    : files;

  const tree = buildTree(filteredFiles);

  return (
    <div className="h-screen bg-bg text-text flex flex-col overflow-hidden">
      <header className="h-14 border-b border-border bg-panel px-5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm text-muted hover:text-text transition"
          >
            ← Dashboard
          </button>
          <h1 className="text-lg font-semibold">CodePulse</h1>
          <span className="text-sm text-muted">/ workspace</span>
        </div>

        <div className="flex-1 max-w-md mx-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="w-full bg-bg border border-border rounded-lg px-3 py-1.5 text-sm text-text placeholder:text-muted outline-none focus:border-accent transition"
          />
        </div>

        <button
          onClick={handleRunReview}
          disabled={!activeFile || reviewing}
          className="text-sm bg-accent text-black px-4 py-1.5 rounded-lg hover:opacity-90 transition disabled:opacity-40"
        >
          {reviewing ? "Reviewing..." : "Run AI Review"}
        </button>
      </header>

      {error && (
        <div className="bg-red-950/40 border-b border-red-800/40 text-red-300 text-sm px-5 py-2 shrink-0">
          {error}
        </div>
      )}
      {importInfo && (
        <div className="bg-green-950/40 border-b border-green-800/40 text-green-300 text-sm px-5 py-2 shrink-0">
          ✓ {importInfo}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* Sidebar */}
        <aside
          style={{ width: `${sidebarWidth}px` }}
          className="bg-panel border-r border-border p-3 overflow-y-auto flex flex-col shrink-0 h-full"
        >
          <div className="flex items-center justify-between mb-3 px-2">
            <h3 className="text-xs uppercase tracking-wider text-muted">Explorer</h3>
            <div className="flex gap-2">
              <label className="cursor-pointer text-xs text-accent hover:underline">
                + Files
                <input type="file" multiple onChange={handleFileUpload} className="hidden" />
              </label>
              <label className="cursor-pointer text-xs text-accent hover:underline">
                + Folder
                <input type="file" webkitdirectory="" directory="" multiple onChange={handleFileUpload} className="hidden" />
              </label>
              <button
                onClick={() => {
                  setGithubModalOpen(true);
                  setImportError("");
                }}
                className="text-xs text-accent hover:underline"
              >
                + GitHub
              </button>
            </div>
          </div>

          {files.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
              <p className="text-sm text-muted mb-3">No files uploaded</p>
              <div className="flex flex-col gap-2 w-full">
                <label className="cursor-pointer bg-accent text-black text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition text-center">
                  Upload Files
                  <input type="file" multiple onChange={handleFileUpload} className="hidden" />
                </label>
                <label className="cursor-pointer border border-border text-text text-sm font-medium px-4 py-2 rounded-lg hover:bg-bg transition text-center">
                  Upload Folder
                  <input type="file" webkitdirectory="" directory="" multiple onChange={handleFileUpload} className="hidden" />
                </label>
                <button
                  onClick={() => {
                    setGithubModalOpen(true);
                    setImportError("");
                  }}
                  className="border border-border text-text text-sm font-medium px-4 py-2 rounded-lg hover:bg-bg transition text-center"
                >
                  Paste Open Project link from GitHub
                </button>
              </div>
            </div>
          ) : (
            <div>
              {Object.entries(tree).map(([name, node]) => (
                <TreeNode
                  key={name}
                  name={name}
                  node={node}
                  depth={0}
                  onFileClick={handleFileClick}
                  activeFile={activeFile}
                  expanded={expanded}
                  setExpanded={setExpanded}
                />
              ))}
            </div>
          )}
        </aside>

        <div
          onMouseDown={() => startDrag("sidebar")}
          className="w-1 bg-border hover:bg-accent cursor-col-resize transition shrink-0"
        />

        <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
          <CodeEditor file={activeFile} />
        </div>

        <div
          onMouseDown={() => startDrag("review")}
          className="w-1 bg-border hover:bg-accent cursor-col-resize transition shrink-0"
        />

        <div
          style={{ width: `${reviewWidth}px` }}
          className="shrink-0 h-full overflow-hidden"
        >
          <ReviewPanel review={currentReview} loading={reviewing} />
        </div>
      </div>

      <GitHubImportModal
        isOpen={githubModalOpen}
        onClose={() => !importing && setGithubModalOpen(false)}
        onImport={handleGitHubImport}
        importing={importing}
        importError={importError}
      />
    </div>
  );
}

export default Workspace;