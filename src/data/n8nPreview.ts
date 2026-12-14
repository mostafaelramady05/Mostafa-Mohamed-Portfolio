import { nodes, type ReportNode } from "./reportNodes";

// Original n8n canvas positions and node versions. Only presentation fields
// are sent to the preview service. Never embed a raw n8n export here.
const positions = {
  sls: { code: [-2048, -1280], loop: [-1840, -1280], sql: [-1536, -1264] },
  prch: { code: [-2048, -1040], loop: [-1856, -1040], sql: [-1536, -1024] },
  kbal: { code: [-2032, -800], loop: [-1840, -800], sql: [-1552, -784] },
  kcard: { code: [-2032, -560], loop: [-1840, -560], sql: [-1552, -544] },
  day: { code: [-2032, -304], loop: [-1840, -304], sql: [-1568, -288] },
  spcrd: { code: [-2048, -64], loop: [-1840, -64], sql: [-1568, -48] },
};

function display(node: ReportNode) {
  switch (node.kind) {
    case "trigger":
      return { type: "googleDriveTrigger", typeVersion: 1, position: [-2800, -704],
        parameters: { triggerOn: "specificFolder", event: "fileCreated" } };
    case "download":
      return { type: "googleDrive", typeVersion: 3, position: [-2608, -704],
        parameters: { operation: "download" } };
    case "switch":
      // Keep all six sockets without including filename expressions or rule IDs.
      return { type: "switch", typeVersion: 3.4, position: [-2448, -768],
        parameters: { rules: { values: node.outputs.map((_, i) => ({
          conditions: {
            options: { caseSensitive: true, typeValidation: "strict", version: 2 },
            conditions: [{
              id: "presentation-" + i, leftValue: "", rightValue: "",
              operator: { type: "string", operation: "equals" },
            }],
            combinator: "and",
          },
        })) } } };
    case "code":
      return { type: "code", typeVersion: 2, position: positions[node.branch!.code].code, parameters: {} };
    case "loop":
      return { type: "splitInBatches", typeVersion: 3, position: positions[node.branch!.code].loop,
        parameters: { batchSize: node.branch!.batch } };
    case "sql":
      return { type: "microsoftSql", typeVersion: 1.1, position: positions[node.branch!.code].sql,
        parameters: { operation: "insert" } };
  }
}

export const preview = {
  name: "From HTML to SQL — presentation copy",
  nodes: nodes.map((node, i) => {
    const { type, typeVersion, position, parameters } = display(node);
    return { id: "preview-" + i, name: node.name, type: "n8n-nodes-base." + type, typeVersion, position, parameters };
  }),
  connections: Object.fromEntries(nodes.map(({ name, kind, outputs }) => {
    const main = outputs.map(node => [{ node, type: "main", index: 0 }]);
    // Output zero is 'done'. Inserts use output one ('loop') and return to the batch node.
    return [name, { main: kind === "loop" ? [[], ...main] : main }];
  })),
  active: false,
  settings: {},
  pinData: {},
};
