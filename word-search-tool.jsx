import { useState, useRef, useCallback } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .app {
    min-height: 100vh;
    background: #0a0a0a;
    color: #f0ece3;
    font-family: 'Syne', sans-serif;
    padding: 40px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .header {
    text-align: center;
    margin-bottom: 48px;
  }

  .header h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    letter-spacing: -2px;
    line-height: 1;
    background: linear-gradient(135deg, #e8ff4d 0%, #ff6b35 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .header p {
    color: #666;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: 10px;
  }

  .card {
    background: #111;
    border: 1px solid #222;
    border-radius: 16px;
    padding: 32px;
    width: 100%;
    max-width: 760px;
    margin-bottom: 24px;
  }

  .card-label {
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #e8ff4d;
    margin-bottom: 14px;
  }

  .drop-zone {
    border: 2px dashed #333;
    border-radius: 12px;
    padding: 48px 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
  }

  .drop-zone:hover, .drop-zone.active {
    border-color: #e8ff4d;
    background: rgba(232, 255, 77, 0.04);
  }

  .drop-zone input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
  }

  .drop-zone .icon {
    font-size: 2.5rem;
    margin-bottom: 12px;
  }

  .drop-zone h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 6px;
  }

  .drop-zone p {
    color: #555;
    font-family: 'Space Mono', monospace;
    font-size: 0.72rem;
  }

  .file-loaded {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    background: rgba(232, 255, 77, 0.06);
    border: 1px solid rgba(232, 255, 77, 0.2);
    border-radius: 10px;
  }

  .file-loaded .file-icon { font-size: 1.5rem; }

  .file-loaded .file-info { flex: 1; }
  .file-loaded .file-name { font-weight: 600; font-size: 0.9rem; }
  .file-loaded .file-meta { color: #666; font-family: 'Space Mono', monospace; font-size: 0.7rem; margin-top: 2px; }

  .clear-btn {
    background: none;
    border: 1px solid #333;
    color: #666;
    border-radius: 6px;
    padding: 6px 12px;
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  .clear-btn:hover { border-color: #ff6b35; color: #ff6b35; }

  .search-row {
    display: flex;
    gap: 12px;
  }

  .search-input {
    flex: 1;
    background: #0a0a0a;
    border: 1px solid #333;
    border-radius: 10px;
    padding: 14px 18px;
    color: #f0ece3;
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s;
  }

  .search-input:focus { border-color: #e8ff4d; }
  .search-input::placeholder { color: #444; }

  .options-row {
    display: flex;
    gap: 16px;
    margin-top: 14px;
    flex-wrap: wrap;
  }

  .toggle-label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-family: 'Space Mono', monospace;
    font-size: 0.72rem;
    color: #666;
    transition: color 0.2s;
  }

  .toggle-label:hover { color: #f0ece3; }

  .toggle-label input[type="checkbox"] {
    accent-color: #e8ff4d;
    width: 14px;
    height: 14px;
  }

  .search-btn {
    background: #e8ff4d;
    color: #0a0a0a;
    border: none;
    border-radius: 10px;
    padding: 14px 28px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    letter-spacing: 0.5px;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .search-btn:hover { background: #f5ff7a; transform: translateY(-1px); }
  .search-btn:active { transform: translateY(0); }
  .search-btn:disabled { opacity: 0.3; cursor: not-allowed; transform: none; }

  .results-card {
    background: #111;
    border: 1px solid #222;
    border-radius: 16px;
    padding: 32px;
    width: 100%;
    max-width: 760px;
    animation: slideUp 0.3s ease;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-bottom: 28px;
  }

  .stat-box {
    background: #0a0a0a;
    border: 1px solid #222;
    border-radius: 10px;
    padding: 18px;
    text-align: center;
  }

  .stat-box .stat-num {
    font-size: 2rem;
    font-weight: 800;
    color: #e8ff4d;
    line-height: 1;
    font-family: 'Space Mono', monospace;
  }

  .stat-box .stat-lbl {
    color: #555;
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: 6px;
  }

  .occurrences-title {
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #444;
    margin-bottom: 14px;
  }

  .occurrence-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 320px;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: #333 transparent;
  }

  .occurrence-item {
    background: #0a0a0a;
    border: 1px solid #1e1e1e;
    border-radius: 8px;
    padding: 12px 16px;
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    line-height: 1.6;
    transition: border-color 0.2s;
  }

  .occurrence-item:hover { border-color: #333; }

  .occurrence-item .line-num {
    color: #e8ff4d;
    margin-right: 10px;
    font-size: 0.65rem;
  }

  .occurrence-item mark {
    background: rgba(232, 255, 77, 0.25);
    color: #e8ff4d;
    border-radius: 3px;
    padding: 1px 3px;
  }

  .no-results {
    text-align: center;
    padding: 40px;
    color: #444;
    font-family: 'Space Mono', monospace;
    font-size: 0.8rem;
  }

  .no-results .emoji { font-size: 2rem; margin-bottom: 12px; }
`;

export default function WordSearchTool() {
  const [fileContent, setFileContent] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [searchWord, setSearchWord] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [results, setResults] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef();

  const loadFile = (file) => {
    if (!file || !file.name.endsWith(".txt")) {
      alert("Please upload a .txt file.");
      return;
    }
    setFileName(file.name);
    setFileSize(file.size);
    setResults(null);
    const reader = new FileReader();
    reader.onload = (e) => setFileContent(e.target.result);
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    loadFile(file);
  };

  const handleSearch = useCallback(() => {
    if (!fileContent || !searchWord.trim()) return;

    const lines = fileContent.split("\n");
    const flags = caseSensitive ? "g" : "gi";
    const pattern = wholeWord
      ? `\\b${searchWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`
      : searchWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(pattern, flags);
    let totalCount = 0;
    const occurrences = [];

    lines.forEach((line, idx) => {
      const matches = line.match(regex);
      if (matches) {
        totalCount += matches.length;
        // highlight
        const highlighted = line.replace(
          new RegExp(pattern, caseSensitive ? "g" : "gi"),
          (m) => `__MARK__${m}__ENDMARK__`
        );
        occurrences.push({ lineNum: idx + 1, count: matches.length, highlighted });
      }
    });

    setResults({
      totalCount,
      lineCount: occurrences.length,
      totalLines: lines.length,
      occurrences,
    });
  }, [fileContent, searchWord, caseSensitive, wholeWord]);

  const renderHighlighted = (text) => {
    const parts = text.split(/(__MARK__|__ENDMARK__)/);
    let inMark = false;
    return parts.map((part, i) => {
      if (part === "__MARK__") { inMark = true; return null; }
      if (part === "__ENDMARK__") { inMark = false; return null; }
      return inMark ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>;
    });
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <h1>WORD FINDER</h1>
          <p>Text File Search Automation</p>
        </div>

        {/* File Upload */}
        <div className="card">
          <div className="card-label">01 — Upload File</div>
          {!fileContent ? (
            <div
              className={`drop-zone ${dragging ? "active" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt"
                onChange={(e) => loadFile(e.target.files[0])}
                onClick={(e) => e.stopPropagation()}
              />
              <div className="icon">📄</div>
              <h3>Drop your .txt file here</h3>
              <p>or click to browse — only .txt files supported</p>
            </div>
          ) : (
            <div className="file-loaded">
              <span className="file-icon">📄</span>
              <div className="file-info">
                <div className="file-name">{fileName}</div>
                <div className="file-meta">{(fileSize / 1024).toFixed(1)} KB · {fileContent.split("\n").length} lines · {fileContent.length} chars</div>
              </div>
              <button className="clear-btn" onClick={() => { setFileContent(null); setResults(null); }}>✕ Clear</button>
            </div>
          )}
        </div>

        {/* Search */}
        <div className="card">
          <div className="card-label">02 — Search Word</div>
          <div className="search-row">
            <input
              className="search-input"
              type="text"
              placeholder="Enter word to search..."
              value={searchWord}
              onChange={(e) => setSearchWord(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch} disabled={!fileContent || !searchWord.trim()}>
              Search
            </button>
          </div>
          <div className="options-row">
            <label className="toggle-label">
              <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} />
              Case Sensitive
            </label>
            <label className="toggle-label">
              <input type="checkbox" checked={wholeWord} onChange={(e) => setWholeWord(e.target.checked)} />
              Whole Word Only
            </label>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="results-card">
            <div className="card-label">03 — Results</div>
            <div className="stats-row">
              <div className="stat-box">
                <div className="stat-num">{results.totalCount}</div>
                <div className="stat-lbl">Total Matches</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">{results.lineCount}</div>
                <div className="stat-lbl">Lines Found</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">{results.totalLines}</div>
                <div className="stat-lbl">Total Lines</div>
              </div>
            </div>

            {results.occurrences.length === 0 ? (
              <div className="no-results">
                <div className="emoji">🔍</div>
                No occurrences of "{searchWord}" found.
              </div>
            ) : (
              <>
                <div className="occurrences-title">Occurrences</div>
                <div className="occurrence-list">
                  {results.occurrences.map((occ, i) => (
                    <div className="occurrence-item" key={i}>
                      <span className="line-num">L{occ.lineNum}</span>
                      {renderHighlighted(occ.highlighted)}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
