import type { ReactNode } from "react";
import { AUTO_WORKFLOW_EXAMPLE, AUTO_WORKFLOWS, type AutoWorkflowId } from "@/content/services/autoWorkflows";
import { Icon, MissedCallIcon, ReceiptIcon } from "./icons";
import { WorkflowBoard } from "./WorkflowBoard";
import { WorkflowDemo } from "./WorkflowDemo";

const ICONS: Record<AutoWorkflowId, ReactNode> = {
  lead: <Icon id="zap" />,
  call: <MissedCallIcon />,
  ai: <Icon id="bot" />,
  nurture: <Icon id="message-circle" />,
  remind: <Icon id="calendar-check" />,
  invoice: <ReceiptIcon />,
  review: <Icon id="star" />,
  winback: <Icon id="repeat" />,
};

// How long each workflow runs when its turn comes round (ms): the assistant's conversation takes longest.
const RUN_MS: Partial<Record<AutoWorkflowId, number>> = { ai: 7400, lead: 4000 };

// AI Automation page, "Eight Workflows, That Do The Chasing For You." (the artboard's .a7-wk, redesigned at the
// client's request): a bento of the eight workflows, the AI Assistant the large dark card, each card's small screen
// running its workflow (WorkflowDemo) as it comes into view, then one card at a time (WorkflowBoard). Each card keeps
// the artboard's words: its stage, its name, when it starts and what it then does.
export function AutoWorkflows() {
  return (
    <section className="n-sec mi sx7" id="workflows" aria-label="Workflows we build">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Workflows We Build
            </span>
            <h2 className="n-h2">
              Eight Workflows,
              <br />
              <span className="n-mu" data-two>
                That Do The Chasing For You.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              Each stage of the journey runs on one or two of these. Every one is set up with your wording, your calendar and your tools.
            </p>
          </div>
        </div>
        <WorkflowBoard className="aw">
          {AUTO_WORKFLOWS.map((workflow) => (
            <article key={workflow.id} className={`aw-c aw-${workflow.id}`} data-ms={RUN_MS[workflow.id]}>
              <div className="tp">
                <span className="ti">{ICONS[workflow.id]}</span>
                <small>
                  <i className="lv" aria-hidden="true" />
                  <b>{workflow.stage.n}</b>
                  {workflow.stage.label}
                </small>
              </div>
              <WorkflowDemo id={workflow.id} />
              <div className="wd">
                <h3>{workflow.title}</h3>
                <dl>
                  <dt>When</dt>
                  <dd>{workflow.when}</dd>
                  <dt>
                    <Icon id="arrow-down" />
                    Then
                  </dt>
                  <dd>{workflow.then}</dd>
                </dl>
              </div>
            </article>
          ))}
        </WorkflowBoard>
        <p className="aw-note">{AUTO_WORKFLOW_EXAMPLE.note}</p>
      </div>
    </section>
  );
}
