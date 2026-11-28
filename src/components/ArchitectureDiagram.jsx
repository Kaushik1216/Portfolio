import React from 'react';
import { ArrowRight } from 'lucide-react';

const diagramSpecs = {
  agent: {
    title: 'ReAct + ADB Eval Loop',
    topRow: ['Task Prompt', 'ReAct SLM', 'MCP Tools'],
    bottomRow: ['ADB Device', 'DeepEval Judge'],
    accent: '#5eead4',
    sub: 'Tool Call • Guardrails • pass@k',
  },
  graph: {
    title: 'Hybrid CodeRAG + KG',
    topRow: ['AST / LSP', 'ChromaDB', 'Neo4j Graph'],
    bottomRow: ['Cross-Rerank', 'MCP Context'],
    accent: '#38bdf8',
    sub: 'Semantic + Structural Call Graph',
  },
  distributed: {
    title: 'Event-Driven HA Cluster',
    topRow: ['MCP / REST', 'Redis SETNX', 'Kafka Topic'],
    bottomRow: ['Kahn DAG', 'S3 / Workers'],
    accent: '#818cf8',
    sub: 'Active-Standby • Exponential Backoff',
  },
  security: {
    title: 'Zero-Trust Behavioral GNN',
    topRow: ['Android Hooks', 'SQLite Graph', 'Subgraph'],
    bottomRow: ['On-Device GNN', 'Threat Score'],
    accent: '#34d399',
    sub: '50–80ms • 94.5% F1 Zero-Day',
  },
  pipeline: {
    title: 'Autonomous SLM Pipeline',
    topRow: ['Multi-Portal', 'Typed JSON', 'Local SLM'],
    bottomRow: ['SQLite WAL', 'MCP / UI'],
    accent: '#f472b6',
    sub: 'Ollama / LM Studio • Deduplicated',
  },
  vision: {
    title: 'Multi-Modal Edge Vision',
    topRow: ['Input Frames', '3D-CNN / YOLO', 'Align / Crop'],
    bottomRow: ['Fusion / VLM', 'Prediction'],
    accent: '#a78bfa',
    sub: 'PyTorch • ONNX / TFLite',
  },
  systems: {
    title: 'Linux Printing Stack',
    topRow: ['DNS-SD', 'GNOME GTK', 'IPP Setup'],
    bottomRow: ['Printer App', 'CUPS 3.x'],
    accent: '#38bdf8',
    sub: 'C • GLib • OpenPrinting',
  },
};

export default function ArchitectureDiagram({ type = 'agent' }) {
  const spec = diagramSpecs[type] || diagramSpecs.agent;

  return (
    <div
      className="arch-diagram"
      style={{ '--diag-accent': spec.accent }}
      aria-label={spec.title}
    >
      <div className="arch-diagram-header">
        <span className="arch-dot" />
        <span className="arch-title">{spec.title}</span>
      </div>

      <div className="arch-rows">
        <div className="arch-row">
          {spec.topRow.map((node, idx) => (
            <React.Fragment key={node}>
              <div className="arch-node">
                <span>{node}</span>
              </div>
              {idx < spec.topRow.length - 1 && (
                <ArrowRight size={13} className="arch-arrow" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="arch-row arch-row-bottom">
          {spec.bottomRow.map((node, idx) => (
            <React.Fragment key={node}>
              <div className="arch-node">
                <span>{node}</span>
              </div>
              {idx < spec.bottomRow.length - 1 && (
                <ArrowRight size={13} className="arch-arrow" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="arch-sub">{spec.sub}</div>
    </div>
  );
}
