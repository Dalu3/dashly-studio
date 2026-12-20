import { useId, useRef, type RefObject } from "react";
import { createPortal } from "react-dom";

import styles from "./ProjectCard.module.css";
import { useProjectCardCursor } from "./useProjectCardCursor";

/* Length of the r=30 circle the words run round. */
const CURSOR_PATH_LENGTH = 2 * Math.PI * 30;

interface ProjectDiscoverCursorProps {
    targetRef: RefObject<HTMLElement | null>;
    enabled: boolean;
    followAcrossCarousel?: boolean;
    label?: string;
    /* How many times the label goes round: fewer for a longer one. */
    repeats?: number;
    className?: string;
}

export function ProjectDiscoverCursor({
    targetRef,
    enabled,
    followAcrossCarousel = false,
    label = "DISCOVER",
    repeats = 3,
    className,
}: ProjectDiscoverCursorProps) {
    const cursorRef = useRef<HTMLSpanElement>(null);
    const cursorPathId = `project-card-cursor-${useId().replace(/:/g, "")}`;

    useProjectCardCursor(targetRef, cursorRef, enabled, followAcrossCarousel);

    return enabled
        ? createPortal(
              <span
                  ref={cursorRef}
                  className={[styles.cursor, className].filter(Boolean).join(" ")}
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
                          {Array.from({ length: repeats }, (_, index) => (
                              <text key={index} className={styles.cursorText}>
                                  <textPath
                                      href={`#${cursorPathId}`}
                                      startOffset={`${(index * 100) / repeats}%`}
                                      /* Spaces the words evenly round the circle. */
                                      textLength={
                                          label === "DISCOVER" || repeats === 1
                                              ? undefined
                                              : CURSOR_PATH_LENGTH / repeats - 3
                                      }
                                  >
                                      {label} <tspan className={styles.cursorSeparator}>·</tspan>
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
