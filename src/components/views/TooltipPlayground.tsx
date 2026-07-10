import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { MinecraftTooltip } from "../tooltip/MinecraftTooltip";
import { tooltipFixtures, type TooltipFixture } from "../tooltip/tooltip.fixtures";
import styles from "./TooltipPlayground.module.css";
import shellStyles from "./ViewShell.module.css";

const referenceImageUrl = import.meta.env.VITE_TOOLTIP_REFERENCE_IMAGE;

interface LineMetrics {
  id: string;
  fontSize: string;
  lineHeight: string;
  offsetHeight: number;
  groupMarginBlockStart: string;
  parentGap: string;
}

function useTooltipMetrics(target: RefObject<HTMLDivElement | null>, fixture: TooltipFixture) {
  const [metrics, setMetrics] = useState<LineMetrics[]>([]);

  useLayoutEffect(() => {
    let active = true;

    const measure = () => {
      const root = target.current;
      const content = root?.querySelector<HTMLElement>("[data-tooltip-content]");

      if (!root || !content) {
        if (active) {
          setMetrics([]);
        }
        return;
      }

      const parentGap = getComputedStyle(content).gap;
      const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-kind]")).flatMap((group) => {
        const groupMarginBlockStart = getComputedStyle(group).marginBlockStart;

        return Array.from(group.querySelectorAll<HTMLParagraphElement>("p[data-tone]")).map((line) => {
          const computed = getComputedStyle(line);
          return {
            id: line.textContent?.trim() || fixture.id,
            fontSize: computed.fontSize,
            lineHeight: computed.lineHeight,
            offsetHeight: line.offsetHeight,
            groupMarginBlockStart,
            parentGap,
          };
        });
      });

      if (active) {
        setMetrics(rows);
      }
    };

    const frame = window.requestAnimationFrame(measure);
    const observer = "ResizeObserver" in window ? new ResizeObserver(measure) : undefined;
    const content = target.current?.querySelector<HTMLElement>("[data-tooltip-content]");
    const observedElement = content ?? target.current;
    if (observedElement) {
      observer?.observe(observedElement);
    }
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);

    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [fixture.id, target]);

  return metrics;
}

export function TooltipPlayground() {
  const [selectedId, setSelectedId] = useState(tooltipFixtures[0].id);
  const [showBaseline, setShowBaseline] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [referenceAvailable, setReferenceAvailable] = useState(Boolean(referenceImageUrl));
  const renderedRef = useRef<HTMLDivElement>(null);
  const selected = tooltipFixtures.find((fixture) => fixture.id === selectedId) ?? tooltipFixtures[0];
  const metrics = useTooltipMetrics(renderedRef, selected);

  return (
    <article className={shellStyles.view}>
      <h2 className={shellStyles.title}>Tooltip Rhythm Playground</h2>
      <section className={styles.playground} aria-label="Tooltip visual regression playground">
        <div className={styles.controls} role="group" aria-label="Tooltip fixtures">
          {tooltipFixtures.map((fixture) => (
            <button
              aria-pressed={selected.id === fixture.id}
              className={styles.choice}
              key={fixture.id}
              onClick={() => setSelectedId(fixture.id)}
              type="button"
            >
              {fixture.label}
            </button>
          ))}
          <button
            aria-pressed={showBaseline}
            className={styles.toggle}
            onClick={() => setShowBaseline((current) => !current)}
            type="button"
          >
            16px baseline grid
          </button>
          <button
            aria-pressed={showDebug}
            className={styles.toggle}
            onClick={() => setShowDebug((current) => !current)}
            type="button"
          >
            computed styles
          </button>
        </div>

        <div className={styles.comparison}>
          <figure className={styles.reference}>
            <figcaption>Target reference</figcaption>
            {referenceImageUrl && referenceAvailable ? (
              <img alt="Minecraft tooltip target reference" onError={() => setReferenceAvailable(false)} src={referenceImageUrl} />
            ) : (
              <div className={styles.referenceUnavailable}>
                Set <code>VITE_TOOLTIP_REFERENCE_IMAGE</code> to compare a target beside the live primitive.
              </div>
            )}
          </figure>

          <div className={styles.rendered} data-baseline={showBaseline ? "true" : undefined} ref={renderedRef}>
            <span className={styles.renderedLabel}>Rendered primitive</span>
            {selected.richText ? (
              <MinecraftTooltip richText={selected.richText} />
            ) : (
              <MinecraftTooltip groups={selected.groups ?? []} />
            )}
          </div>
        </div>

        {showDebug ? (
          <dl className={styles.debug}>
            {metrics.length ? (
              metrics.map((metric, index) => (
                <div className={styles.debugRow} key={`${metric.id}-${index}`}>
                  <dt>{metric.id}</dt>
                  <dd>
                    font {metric.fontSize}; line-height {metric.lineHeight}; offsetHeight {metric.offsetHeight}px;
                    group margin {metric.groupMarginBlockStart}; parent gap {metric.parentGap}
                  </dd>
                </div>
              ))
            ) : (
              <div className={styles.debugRow}>
                <dt>Raw text</dt>
                <dd>RichTooltipText preserves pre-wrap whitespace; structured-line metrics are unavailable.</dd>
              </div>
            )}
          </dl>
        ) : null}
      </section>
    </article>
  );
}
