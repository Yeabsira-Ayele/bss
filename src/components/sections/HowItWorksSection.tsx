import type { HowItWorksStep } from '../../types/site';

interface HowItWorksSectionProps {
  steps: HowItWorksStep[];
}

export function HowItWorksSection({ steps }: HowItWorksSectionProps) {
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

      <p className="lead how-note">
        Your mobile operator charges for each SMS as usual.
      </p>
    </section>
  );
}
