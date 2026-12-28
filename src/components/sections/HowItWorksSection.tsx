import type { HowItWorksStep } from '../../types/site';

interface HowItWorksSectionProps {
  steps: HowItWorksStep[];
  facts: string[];
}

export function HowItWorksSection({ steps, facts }: HowItWorksSectionProps) {
  return (
    <section id="how">
      <h2>How it works</h2>

      <div className="grid three">
        {steps.map((step) => (
          <div key={step.stepNumber} className="card">
            <div className="n">{step.stepNumber}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>

      <ul className="facts">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>

      <p className="lead how-note">
        Your mobile operator charges for each SMS as usual.
      </p>
    </section>
  );
}
