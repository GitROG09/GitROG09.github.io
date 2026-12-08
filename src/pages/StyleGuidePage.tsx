import { motion, useReducedMotion } from "framer-motion";

const darkColors = [
  ["Background", "#080B14"],
  ["Surface", "#131B2B"],
  ["Border", "#94A3B826"],
  ["Text", "#F8FAFC"],
  ["Muted", "#A1AFC3"],
  ["Accent", "#3B82F6"],
  ["Signal", "#22D3EE"],
] as const;

const lightColors = [
  ["Background", "#F4F7FC"],
  ["Surface", "#FFFFFF"],
  ["Border", "#4755693B"],
  ["Text", "#101828"],
  ["Muted", "#526079"],
  ["Accent", "#2563EB"],
  ["Signal", "#0E7490"],
] as const;

function ColorSwatches({
  title,
  colors,
}: {
  title: string;
  colors: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <div className="theme-swatch-group">
      <h3 className="swatch-theme-name">{title}</h3>
      <div className="swatch-grid">
        {colors.map(([name, value]) => (
          <div className="swatch-card" key={name}>
            <span className="swatch-chip" style={{ backgroundColor: value }} />
            <span className="swatch-name">{name}</span>
            <code className="swatch-value">{value}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

function MotionSamples() {
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="motion-grid">
      <motion.div
        className="motion-card"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        <span className="motion-index">01</span>
        <span className="motion-dot" />
        <span className="motion-copy">Soft entrance</span>
      </motion.div>
      <motion.button
        className="motion-card motion-card-button"
        type="button"
        whileHover={reduceMotion ? undefined : { y: -3 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        transition={transition}
      >
        <span className="motion-index">02</span>
        <span className="motion-ring" />
        <span className="motion-copy">Hover / press</span>
      </motion.button>
      <motion.div
        className="motion-card"
        animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
        transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity }}
      >
        <span className="motion-index">03</span>
        <span className="motion-pulse" />
        <span className="motion-copy">Quiet pulse</span>
      </motion.div>
    </div>
  );
}

export function StyleGuidePage() {
  return (
    <div className="style-guide">
      <div className="page-heading">
        <p className="eyebrow">FOUNDATION / 001</p>
        <h1>Style guide<span className="heading-period">.</span></h1>
        <p className="page-intro">
          A small system for clear thinking and considered interfaces.
        </p>
      </div>

      <section className="guide-section" aria-labelledby="color-heading">
        <div className="section-heading">
          <span className="section-number">01</span>
          <h2 id="color-heading">Color</h2>
        </div>
        <div className="color-themes">
          <ColorSwatches title="Dark / default" colors={darkColors} />
          <ColorSwatches title="Light" colors={lightColors} />
        </div>
      </section>

      <section className="guide-section" aria-labelledby="type-heading">
        <div className="section-heading">
          <span className="section-number">02</span>
          <h2 id="type-heading">Type</h2>
        </div>
        <div className="type-specimen">
          <div className="type-row type-display">
            <span className="type-label">Display / Fraunces</span>
            <p>LLM systems, NLP pipelines and data tools.</p>
          </div>
          <div className="type-row type-body">
            <span className="type-label">Body / Inter</span>
            <p>
              I build Python systems that use LLMs, NLP and data, from a document
              redaction tool on Azure OpenAI to a multi-agent system with a full test
              suite.
            </p>
          </div>
          <div className="type-row type-mono">
            <span className="type-label">Mono / JetBrains Mono</span>
            <p>01 / RESEARCH · 2026—27 · VERIFIED</p>
          </div>
          <div className="scale-list" aria-label="Type scale">
            <span className="scale-label">Type scale</span>
            <span className="scale-item scale-display">Display / 4.5rem</span>
            <span className="scale-item scale-lg">Heading / 2.5rem</span>
            <span className="scale-item scale-md">Subheading / 1.5rem</span>
            <span className="scale-item scale-sm">Body / 1rem</span>
            <span className="scale-item scale-xs">Label / 0.75rem</span>
          </div>
        </div>
      </section>

      <section className="guide-section" aria-labelledby="spacing-heading">
        <div className="section-heading">
          <span className="section-number">03</span>
          <h2 id="spacing-heading">Spacing</h2>
        </div>
        <div className="spacing-list">
          {[
            ["space-1", "4px"],
            ["space-2", "8px"],
            ["space-3", "12px"],
            ["space-4", "16px"],
            ["space-6", "24px"],
            ["space-8", "32px"],
            ["space-12", "48px"],
            ["space-16", "64px"],
            ["space-24", "96px"],
          ].map(([token, size]) => (
            <div className="spacing-row" key={token}>
              <code>{token}</code>
              <span className="spacing-track">
                <span className="spacing-bar" style={{ width: size }} />
              </span>
              <span className="spacing-size">{size}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="guide-section" aria-labelledby="buttons-heading">
        <div className="section-heading">
          <span className="section-number">04</span>
          <h2 id="buttons-heading">Buttons & tags</h2>
        </div>
        <div className="component-sample">
          <div className="button-row" aria-label="Button styles">
            <button type="button" className="button button-primary">
              Primary action <span aria-hidden="true">↗</span>
            </button>
            <button type="button" className="button button-secondary">
              Secondary
            </button>
            <button type="button" className="button button-quiet">
              Quiet action
            </button>
          </div>
          <div className="tag-row" aria-label="Tag styles">
            <span className="tag">Python</span>
            <span className="tag tag-accent">In progress</span>
            <span className="tag tag-signal">Verified</span>
            <span className="tag tag-outline">MCP server</span>
          </div>
        </div>
      </section>

      <section className="guide-section" aria-labelledby="motion-heading">
        <div className="section-heading">
          <span className="section-number">05</span>
          <h2 id="motion-heading">Motion</h2>
        </div>
        <p className="section-note">
          Short, deliberate movement. Interactions respect reduced-motion preferences.
        </p>
        <MotionSamples />
      </section>
    </div>
  );
}
