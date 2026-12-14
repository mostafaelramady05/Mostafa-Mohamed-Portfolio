import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Expand, List, Minimize, Moon, Search, Sun, X } from "lucide-react";
import WorkflowCanvas, { NodeIcon } from "@/components/WorkflowCanvas";
import { nodes, edges, type ReportNode } from "@/data/reportNodes";
import { branches } from "@/data/workflowGraph";
import { reportRoutes } from "@/data/reportExamples";
import "./ReportWorkflow.css";

type SelectNode = (node: ReportNode) => void;

function NodeLinks({ items, select }: { items: ReportNode[]; select: SelectNode }) {
  return (
    <ul className="node-links">
      {items.map(node => (
        <li key={node.name}>
          <button type="button" onClick={() => select(node)}>
            <NodeIcon kind={node.kind} />
            <span>{node.name}
              <small>{node.branch ? reportRoutes[node.branch.code].label + " · " : ""}{node.subtitle}</small>
            </span>
            <ChevronRight className="ms-auto size-4 shrink-0" />
          </button>
        </li>
      ))}
    </ul>
  );
}

function Inspector({ node, select }: { node: ReportNode; select: SelectNode }) {
  const inputs = edges.filter(e => e.target === node).map(e => e.source);
  const outputs = edges.filter(e => e.source === node).map(e => e.target);
  const branch = node.branch;
  return (
    <div className="node-inspector">
      <div className="flex items-center gap-3">
        <NodeIcon kind={node.kind} />
        <div>
          <p className="text-sm text-muted-foreground">{branch ? reportRoutes[branch.code].label : "Google Drive to SQL Server"}</p>
          <h2 tabIndex={-1}>{node.name}</h2>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed">{node.description}</p>
      {branch && (
        <dl>
          <div><dt>Filename contains</dt><dd>{branch.code.toUpperCase()}</dd></div>
          <div><dt>Table</dt><dd>{reportRoutes[branch.code].table}</dd></div>
        </dl>
      )}
      {node.kind === "sql" && branch && (
        <>
          <h3>Insert columns</h3>
          <div className="flex flex-wrap gap-1.5">
            {branch.columns.split(", ").map(field => <code key={field}>{field}</code>)}
          </div>
        </>
      )}
      {inputs.length > 0 && <><h3>From</h3><NodeLinks items={inputs} select={select} /></>}
      <h3>{node.kind === "sql" ? "Return to" : "Next"}</h3>
      <NodeLinks items={outputs} select={select} />
    </div>
  );
}

function matches(node: ReportNode, query: string) {
  const branch = node.branch;
  const report = branch && reportRoutes[branch.code];
  const words = [node.name, node.title, node.subtitle, node.kind, branch?.code,
    report?.label, report?.table, node.kind === "sql" ? branch?.columns : ""].join(" ").toLowerCase();
  return query.toLowerCase().trim().split(/\s+/).every(term => words.includes(term));
}

export default function ReportWorkflow() {
  const [panel, setPanel] = useState<"list" | ReportNode | null>(null);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState("");
  const inspector = useRef<HTMLElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const selected = panel === "list" ? null : panel;
  const results = nodes.filter(node => matches(node, query));

  function open(next: ReportNode | "list") {
    if (!inspector.current?.contains(document.activeElement)) {
      returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setPanel(next);
  }

  function close() {
    setPanel(null);
    setQuery("");
    const target = returnTo.current;
    requestAnimationFrame(() => (target?.isConnected && target !== document.body ? target : searchButton.current)?.focus());
  }

  useEffect(() => {
    if (!inspector.current) return;
    inspector.current.scrollTop = 0;
    inspector.current.querySelector<HTMLElement>(panel === "list" ? "input" : "h2")?.focus({ preventScroll: true });
  }, [panel]);

  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  async function toggleScreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setError("Fullscreen is unavailable in this browser.");
    }
  }

  return (
    <main id="main" tabIndex={-1} className={dark ? "report-map dark" : "report-map light"}
      onKeyDown={event => {
        if (event.key === "Escape" && panel) close();
      }}>
      <header className="map-header">
        <Link to="/projects/html-to-sql-automation" className="map-button" aria-label="Back to case study" title="Back to case study">
          <ArrowLeft />
        </Link>
        <div className="map-heading">
          <h1>From HTML to SQL</h1>
          <p>n8n · {nodes.length} nodes · {branches.length} routes</p>
        </div>
        <button type="button" className="map-button find-node" ref={searchButton}
          aria-label="Search nodes" aria-expanded={panel === "list"} onClick={() => {
            if (panel === "list") close();
            else open("list");
          }}>
          <Search /><span>Search nodes</span>
        </button>
        <button type="button" className="map-button" aria-label={dark ? "Light mode" : "Dark mode"}
          title={dark ? "Light mode" : "Dark mode"} onClick={() => setDark(!dark)}>
          {dark ? <Sun /> : <Moon />}
        </button>
        {document.fullscreenEnabled && (
          <button type="button" className="map-button" onClick={toggleScreen}
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} title={fullscreen ? "Exit fullscreen" : "Fullscreen"}>
            {fullscreen ? <Minimize /> : <Expand />}
          </button>
        )}
      </header>
      {error && <p role="alert">{error}</p>}
      <div className="map-workspace">
        <WorkflowCanvas selected={selected} onSelect={open} />
        {panel && (
          <aside ref={inspector} className="map-panel" aria-label="Workflow nodes">
            <div className="panel-bar">
              {selected ? <button type="button" onClick={() => open("list")}><List /> All nodes</button> : <h2>Search nodes</h2>}
              <button type="button" className="map-button" onClick={close} aria-label="Close panel"><X /></button>
            </div>
            {selected ? <Inspector node={selected} select={open} /> : (
              <>
                <input type="search" placeholder="Node, table or column" aria-label="Node, table or column"
                  value={query} onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && results.length) open(results[0]); }} />
                <p className="my-3 text-sm text-muted-foreground" role="status">
                  {results.length ? results.length + " of " + nodes.length + " nodes" : "No matches. Try sales or inventory."}
                </p>
                <NodeLinks items={results} select={open} />
              </>
            )}
          </aside>
        )}
      </div>
    </main>
  );
}
