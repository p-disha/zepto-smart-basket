export default function ExperimentGoals() {
  return (
    <div className="experiment-goals">
      <h2>Experiment goals</h2>
      <p className="experiment-goals__intro">
        This screen frames the product hypothesis behind this prototype. The numbers below are
        <strong> proposed metrics only</strong> — nothing here is a measured result, and no experiment
        has actually been run.
      </p>

      <section>
        <h3>Hypothesis</h3>
        <p>
          Surfacing relevant complementary products and optional replenishment reminders at the
          right, low-friction moments can help customers consolidate genuinely useful purchases —
          without slowing down shoppers who want just one item.
        </p>
      </section>

      <section>
        <h3>Primary metric</h3>
        <ul>
          <li>Incremental relevant recommended items added per eligible order, vs. a control experience.</li>
        </ul>
      </section>

      <section>
        <h3>Guardrail metrics</h3>
        <ul>
          <li>Order completion rate, especially for one-item orders</li>
          <li>Orders per active customer over time</li>
          <li>Recommendation dismissal rate</li>
          <li>Reminder opt-out rate</li>
          <li>Recommended-item removal rate</li>
          <li>Checkout abandonment rate</li>
        </ul>
      </section>

      <section>
        <h3>Scaling rule</h3>
        <p>
          An experiment like this should only graduate to full rollout if the primary metric
          improves <em>without</em> unacceptable deterioration in any guardrail metric above.
        </p>
      </section>

      <p className="experiment-goals__footnote">
        All product data, purchase history, and recommendation logic in this prototype are mocked
        for demonstration purposes.
      </p>
    </div>
  );
}
