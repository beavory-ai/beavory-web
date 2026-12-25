type Kind = "event" | "agent" | "system" | "person" | "result";

type Job = {
  industry: string;
  title: string;
  steps: {
    kind: Kind;
    labels: string[];
    text: string;
    outage?: { down: string; recovery: string };
  }[];
};

function workflow(job: Job) {
  const stages = job.steps.map(({ labels, kind, text }, column) => ({
    kind, text, column,
    nodes: labels.map((_, branch) => `${column}-${branch}`),
  }));
  const nodes = stages.flatMap(({ nodes, kind, column }) =>
    nodes.map((id, branch) => ({ id, kind, column, branch, parallel: nodes.length > 1, label: job.steps[column].labels[branch] })),
  );
  const edges = stages.slice(1).flatMap(({ nodes }, index) =>
    stages[index].nodes.flatMap(source =>
      nodes.map(target => ({ id: `${source}:${target}`, source, target })),
    ),
  );
  // Recovery continues at the next action, leaving the completed action saved.
  const steps = stages.flatMap((stage, index) => {
    const outage = job.steps[index].outage;
    if (!outage) return [stage];
    return [
      stage,
      { ...stages[index + 1], kind: "outage" as const, text: outage.down },
      { ...stages[index + 1], kind: "recovery" as const, text: outage.recovery },
    ];
  });
  return { ...job, steps, nodes, edges, columns: stages.length };
}

export type Workflow = ReturnType<typeof workflow>;

export const WORKFLOWS = [
  workflow({
    industry: "Online retail",
    title: "A customer wants money back",
    steps: [
      { kind: "event", labels: ["Customer email"], text: "A customer emails about a double charge for order 8841." },
      { kind: "agent", labels: ["Read request"], text: "The agent identifies a request to refund the second payment." },
      { kind: "system", labels: ["Two €84 payments", "€50 limit"], text: "The order system finds two €84 payments while the policy check shows refunds over €50 need approval." },
      { kind: "person", labels: ["Approve refund"], text: "The support lead approves the refund." },
      {
        kind: "system", labels: ["Refund €84"], text: "The payment provider refunds €84.",
        outage: {
          down: "The server runs out of memory and crashes. The refund is already saved as done.",
          recovery: "Beavory sees the paid refund, skips it and writes the reply. The customer is not paid twice.",
        },
      },
      { kind: "result", labels: ["Reply to customer"], text: "The customer gets a reply about the refund." },
    ],
  }),
  workflow({
    industry: "Finance",
    title: "A supplier invoice arrives",
    steps: [
      { kind: "event", labels: ["€4,300 invoice"], text: "A supplier emails an invoice for €4,300." },
      { kind: "agent", labels: ["Read invoice"], text: "The agent reads the supplier, amount and due date." },
      { kind: "system", labels: ["€4,000 order", "Bank details match"], text: "The purchase order is for €4,000 and the bank details match a known supplier." },
      { kind: "agent", labels: ["Flag €300 gap"], text: "The agent flags the €300 difference." },
      { kind: "person", labels: ["Review invoice"], text: "The finance manager sees the invoice, the order and the €300 difference, and approves it." },
      { kind: "system", labels: ["Book invoice"], text: "Accounting books the approved invoice." },
      { kind: "result", labels: ["Payment scheduled"], text: "Payment is scheduled." },
    ],
  }),
  workflow({
    industry: "Logistics",
    title: "A shipment is running late",
    steps: [
      { kind: "event", labels: ["Carrier alert"], text: "The carrier reports a delay of two days." },
      { kind: "system", labels: ["Find orders"], text: "The order system finds the affected orders." },
      { kind: "system", labels: ["Promised dates", "Carrier prices"], text: "Your systems check promised delivery dates and prices from other carriers." },
      { kind: "agent", labels: ["Suggest plans"], text: "The agent suggests a plan for each order." },
      { kind: "person", labels: ["Pick a plan"], text: "The dispatcher compares the plans and their cost, and picks one." },
      { kind: "system", labels: ["Book carrier"], text: "Your system books the new carrier." },
      { kind: "result", labels: ["Dates sent"], text: "Customers hear the new delivery date." },
    ],
  }),
  workflow({
    industry: "Software teams",
    title: "Checkout is failing",
    steps: [
      { kind: "event", labels: ["Error alert"], text: "Monitoring reports checkout errors." },
      { kind: "system", labels: ["Load logs", "Load deploys"], text: "Your systems load logs and recent deploys together." },
      { kind: "agent", labels: ["Find cause"], text: "The agent names the likely cause of the checkout errors." },
      { kind: "person", labels: ["Approve rollback"], text: "The engineer sees the likely cause and the deploy behind it, and approves the rollback." },
      { kind: "system", labels: ["Roll back"], text: "Your deploy tool rolls back the deploy." },
      { kind: "result", labels: ["Post report"], text: "An incident summary is posted." },
    ],
  }),
];
