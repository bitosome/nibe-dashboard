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
    .root {
      isolation: isolate;
    }
    .root,
    .panel,
    .modal-content {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    button {
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    ha-icon {
      display: inline-flex;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 22px;
      flex: 0 0 22px;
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
    /* The main tile: the shape of the others, larger. */
    .comfort {
      display: grid;
      gap: var(--tile-gap);
      padding: 12px;
    }
    .comfort-top {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .comfort-top .family-main-reading {
      flex: 1;
    }
    .comfort-top .family-chip {
      flex: none;
    }
    /* A word in the place of the number, as quiet as in a tile. */
    .family-stepper.missing output {
      padding: 0 4px;
      color: var(--secondary-text-color);
      font-size: 12px;
      font-weight: 400;
    }
    .room-temp {
      display: block;
      color: var(--primary-text-color);
      font-size: 18px;
      font-weight: 600;
      line-height: 22px;
      font-variant-numeric: tabular-nums;
    }
    /* The result of a command stays in view in a long list of rooms. */
    .modal-content > .feedback {
      position: sticky;
      bottom: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        animation: none !important;
        transition: none !important;
      }
    }
  `,
];
