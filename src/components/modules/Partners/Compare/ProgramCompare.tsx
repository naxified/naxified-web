import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { PROGRAM_COMPARISON, type CompareCell } from "@/content/partners/compare";
import { PARTNER_PROGRAMS } from "@/content/partners/programs";
import { Icon } from "../Icon";

function Cell({ cell, column }: { cell: CompareCell; column: "c1" | "c2" }) {
  if (cell.free) {
    return (
      <span role="cell" className={column}>
        <span className="pt-fr0">
          <Icon name="check" />
          {cell.text}
        </span>
      </span>
    );
  }
  return (
    <span role="cell" className={column}>
      {cell.strong && <strong>{cell.strong}</strong>}
      {cell.strong ? ` ${cell.text}` : cell.text}
    </span>
  );
}

// Two Programs, Compared In One Minute: the artboard's table (ARIA table roles on its grid rows), white label
// on the first column, affiliate on the second. Once seen (RevealOnView), it fills in row by row.
export function ProgramCompare() {
  const [whiteLabel, affiliate] = PARTNER_PROGRAMS;
  return (
    <section className="n-sec mi" aria-label="Compare the programs">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Side By Side
            </span>
            <h2 className="n-h2">
              Two Programs,
              <br />
              <span className="n-mu" data-two="">
                Compared In One Minute.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              The biggest difference is who owns the client. As a white label partner the client is yours. As an affiliate the client is ours, and you are paid
              for the introduction.
            </p>
          </div>
        </div>
        <RevealOnView items=".pt-cmp" margin="-25%" />
        <div className="pt-cmp n-r" role="table" aria-label="White label and affiliate programs compared">
          <div className="pt-cr hd" role="row">
            <span role="columnheader" />
            <span role="columnheader" className="c1">
              <span className="n-ic sm fo">
                <Icon name={whiteLabel.icon} />
              </span>
              {whiteLabel.name}
            </span>
            <span role="columnheader" className="c2">
              <span className="n-ic sm gl">
                <Icon name={affiliate.icon} />
              </span>
              {affiliate.name}
            </span>
          </div>
          {PROGRAM_COMPARISON.map((row) => (
            <div key={row.label} className={row.highlight ? "pt-cr hl" : "pt-cr"} role="row">
              <b role="rowheader">{row.label}</b>
              <Cell cell={row.whiteLabel} column="c1" />
              <Cell cell={row.affiliate} column="c2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
