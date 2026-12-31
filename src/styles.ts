import { css } from "lit";
import {
  familyStyles,
  headerStyles,
  dialogStyles,
  glowStyles,
  componentStyles,
  controlStyles,
  tileStyles,
} from "@bitosome/ha-card-ui";
export const cardStyles = [
  familyStyles,
  headerStyles,
  dialogStyles,
  glowStyles,
  componentStyles,
  controlStyles,
  tileStyles,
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
      gap: var(--tile-gap);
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
    button:focus-visible {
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
    .title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 8px;
      min-width: 0;
    }
    /* The state, in the colour of the disc beside it. */
    .state.heat {
      --family-tone: var(--status-heat-color);
    }
    .state.water {
      --family-tone: var(--family-active);
    }
    .state.cool {
      --family-tone: var(--status-cool-color);
    }
    .panel {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    .modal-content {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    .family-dialog-body {
      container-type: inline-size;
    }
    /* The main reading: a tile like the others, larger. */
    .comfort {
      padding: 6px 0 12px;
    }
    .comfort.on,
    .room.on {
      --secondary-text-color: var(--family-muted-active);
      background: var(--tile-face-active);
    }
    .comfort-top {
      display: flex;
      align-items: center;
    }
    .comfort-top .family-chip {
      flex: none;
      margin-inline-end: 12px;
    }
    .indoor {
      --tile-h: 68px;
      --family-device-icon-size: 32px;
      --family-device-value-size: 38px;
    }
    .indoor .family-device-value {
      line-height: 1.1;
    }
    .indoor .family-device-value small {
      font-size: 18px;
    }
    .comfort .family-control-row {
      padding: 0 12px;
    }
    /* On a phone the name keeps a narrow column, so the stepper stays beside it. */
    .comfort .family-control-copy,
    .room .family-control-copy {
      flex-basis: 80px;
    }
    .family-stepper.missing output {
      padding: 0 4px;
      color: var(--secondary-text-color);
      font-size: 12px;
      font-weight: 400;
    }
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 4px 12px 0;
    }
    h2 {
      font-size: 18px;
      margin: 0;
      font-weight: 600;
    }
    h3 {
      font-size: 13px;
      margin: 0 0 4px;
      font-weight: 650;
    }
    .hint {
      font-size: 12px;
      color: var(--family-muted);
      line-height: 1.6;
      margin: 0;
      padding: 0 12px;
    }
    /* The text and the discs of all rows start on one line. */
    .group {
      padding: 12px 12px 4px;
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
    .rooms {
      display: grid;
      gap: var(--tile-gap);
    }
    .room {
      padding: 10px 12px;
    }
    .room.on .family-row-disc {
      color: var(--icon-on-fill);
      background: var(--status-heat-color);
    }
    .room-temp {
      display: block;
      color: var(--primary-text-color);
      font-size: 18px;
      font-weight: 600;
      line-height: 22px;
      font-variant-numeric: tabular-nums;
    }
    .room-temp.missing {
      color: var(--family-unavailable);
      font-size: 12px;
      font-weight: 400;
    }
    .settings {
      display: grid;
      gap: 16px;
      padding-bottom: 12px;
    }
    .collapsible {
      padding: 6px 12px;
    }
    .collapsible .family-disclosure-toggle {
      gap: 12px;
      padding: 0;
    }
    .collapsible h3 {
      margin-top: 12px;
    }
    .collapsible .hint {
      padding: 8px 0 4px;
    }
    .history {
      display: grid;
      gap: var(--tile-gap);
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        animation: none !important;
        transition: none !important;
      }
    }
  `,
];
