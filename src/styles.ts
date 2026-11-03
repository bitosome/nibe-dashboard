import { css } from "lit";
import {
  familyStyles,
  headerStyles,
  metricStyles,
  navigationStyles,
  dialogStyles,
  glowStyles,
  componentStyles,
} from "@bitosome/ha-card-ui";
export const cardStyles = [
  familyStyles,
  headerStyles,
  metricStyles,
  navigationStyles,
  dialogStyles,
  glowStyles,
  componentStyles,
  css`
    :host {
      color: var(--primary-text-color, #26352f);
      font-family: var(--family-font);
    }
    :host([hidden]) {
      display: none;
    }
    * {
      box-sizing: border-box;
    }
    ha-card {
      display: block;
      padding: var(--tile-padding-large);
      background: var(--family-surface);
      border: 1px solid var(--divider-color, #0001);
      border-radius: var(--ha-card-border-radius, 24px);
      /* Contain decoration at the card boundary; tile gutters stay unclipped. */
      overflow: clip;
    }
    .outer {
      container-type: inline-size;
    }
    .root {
      isolation: isolate;
      display: grid;
      gap: var(--large-gap);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border: 0;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    button:disabled {
      cursor: default;
      opacity: 0.45;
    }
    button:focus-visible,
    summary:focus-visible {
      outline: 3px solid var(--primary-color, var(--status-active-color));
      outline-offset: 3px;
    }
    ha-icon {
      display: inline-flex;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 22px;
      flex: 0 0 22px;
    }
    .status-line {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 4px 8px 8px;
      font-size: 13px;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--family-muted);
    }
    .heat .dot {
      background: var(--status-heat-color);
    }
    .water .dot {
      background: var(--family-active);
    }
    .cool .dot {
      background: var(--status-cool-color);
    }
    .outside {
      color: var(--family-muted);
      margin-left: auto;
      font-size: 12px;
    }
    .panel {
      display: grid;
      gap: var(--large-gap);
      min-width: 0;
    }
    .modal-content {
      display: grid;
      gap: var(--large-gap);
      min-width: 0;
    }
    .family-dialog-body {
      container-type: inline-size;
    }
    .comfort {
      padding: 22px;
    }
    .eyebrow {
      color: var(--family-muted);
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comfort-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
    }
    .reading {
      display: flex;
      align-items: baseline;
      gap: 4px;
      margin: 12px 0 20px;
    }
    .reading strong {
      font-size: clamp(42px, 12cqw, 56px);
      line-height: 1;
      font-weight: 550;
      letter-spacing: -0.055em;
      font-variant-numeric: tabular-nums;
    }
    .reading span {
      color: var(--family-muted);
      font-size: 23px;
    }
    .reading .missing {
      font-size: 26px;
      letter-spacing: -0.025em;
    }
    .stepper output .family-unavailable {
      font-weight: 500;
    }
    .comfort-footer,
    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .setting-copy {
      min-width: 0;
    }
    .setting-copy strong {
      font-size: 14px;
      font-weight: 600;
    }
    .setting-copy small {
      display: block;
      color: var(--family-muted);
      line-height: 1.5;
      font-size: 12px;
      margin-top: 4px;
    }
    .stepper {
      display: flex;
      align-items: center;
      border-radius: 999px;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      padding: 3px;
      gap: 3px;
      flex-shrink: 0;
    }
    .stepper button {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--family-surface);
      font-size: 21px;
    }
    .stepper output {
      min-width: 49px;
      text-align: center;
      font-size: 14px;
      font-weight: 650;
      font-variant-numeric: tabular-nums;
    }
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 4px 8px 0;
    }
    h2 {
      font-size: 18px;
      margin: 0;
      letter-spacing: -0.025em;
      font-weight: 650;
    }
    h3 {
      font-size: 13px;
      margin: 0 0 12px;
      font-weight: 650;
    }
    .hint {
      font-size: 12px;
      color: var(--family-muted);
      line-height: 1.6;
      margin: 0;
      padding: 0 8px;
    }
    .group {
      padding: 18px;
    }
    .rows {
      display: grid;
      gap: 0;
    }
    .data-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 44px;
      gap: 18px;
      font-size: 12px;
      background: transparent;
      text-align: left;
      padding: 7px 0;
      border-bottom: 1px solid
        color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }
    .data-row:last-child {
      border-bottom: 0;
    }
    .data-row span {
      color: var(--family-muted);
    }
    .data-row b {
      text-align: right;
      font-weight: 550;
      overflow-wrap: anywhere;
      max-width: 60%;
    }
    .room {
      padding: 16px 18px;
    }
    .room-top {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
    }
    .room-top .room-title {
      flex: 1;
      min-width: 0;
      font-size: 14px;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .room-top .room-temp {
      font-size: 20px;
      font-weight: 550;
      letter-spacing: -0.03em;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .room-top .room-temp.missing {
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0;
    }
    .room-state {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--family-muted);
    }
    .room-state .dot {
      width: 5px;
      height: 5px;
    }
    .room.heating .room-state {
      color: var(--status-heat-color);
    }
    .room.heating .dot {
      background: var(--status-heat-color);
    }
    .rooms {
      display: grid;
      gap: var(--large-gap);
    }
    .settings {
      display: grid;
      gap: 18px;
    }
    details {
      padding: 0 8px;
    }
    summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: pointer;
      padding: 11px 0;
      min-height: 44px;
      font-size: 13px;
      font-weight: 600;
      list-style: none;
    }
    summary::-webkit-details-marker {
      display: none;
    }
    summary ha-icon {
      color: var(--family-muted);
      transition: transform 160ms ease;
    }
    details[open] > summary ha-icon {
      transform: rotate(180deg);
    }
    .history {
      display: grid;
      gap: var(--large-gap);
    }
    @container (min-width:600px) {
      .rooms {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .comfort {
        padding: 24px;
      }
    }
    @container (max-width:340px) {
      .comfort {
        padding: 18px 14px;
      }
      .setting-row {
        flex-wrap: wrap;
      }
      .comfort-footer {
        gap: 6px;
      }
      .stepper button {
        width: 44px;
      }
      .stepper output {
        min-width: 44px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        animation: none !important;
        transition: none !important;
      }
    }
  `,
];
