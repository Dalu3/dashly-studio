import { useId, useRef, type RefObject } from "react";
import { createPortal } from "react-dom";

import styles from "./ProjectCard.module.css";
import { useProjectCardCursor } from "./useProjectCardCursor";

const CURSOR_WORD_OFFSETS = ["0%", "33.333%", "66.667%"] as const;

interface ProjectDiscoverCursorProps {
    targetRef: RefObject<HTMLElement | null>;
    enabled: boolean;
    followAcrossCarousel?: boolean;
}

export function ProjectDiscoverCursor({
    targetRef,
    enabled,
    followAcrossCarousel = false,
}: ProjectDiscoverCursorProps) {
    const cursorRef = useRef<HTMLSpanElement>(null);
    const cursorPathId = `project-card-cursor-${useId().replace(/:/g, "")}`;

    useProjectCardCursor(targetRef, cursorRef, enabled, followAcrossCarousel);

    return enabled
        ? createPortal(
              <span
                  ref={cursorRef}
                  className={styles.cursor}
                  data-project-cursor=""
                  data-active="false"
                  aria-hidden="true"
              >
                  <svg viewBox="0 0 100 100" focusable="false">
                      <circle className={styles.cursorCircle} cx="50" cy="50" r="50" />
                      <g className={styles.cursorSpinner}>
                          <defs>
                              <path
                                  id={cursorPathId}
                                  d="M 50,50 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0"
                              />
                          </defs>
                          {CURSOR_WORD_OFFSETS.map((startOffset) => (
                              <text key={startOffset} className={styles.cursorText}>
                                  <textPath
                                      href={`#${cursorPathId}`}
                                      startOffset={startOffset}
                                  >
                                      DISCOVER <tspan className={styles.cursorSeparator}>·</tspan>
                                  </textPath>
                              </text>
                          ))}
                      </g>
                  </svg>
              </span>,
              document.body,
          )
        : null;
}
