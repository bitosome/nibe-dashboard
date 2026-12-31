import { LitElement, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  designTokens,
  UI_ICONS,
  GLOW_COLORS,
  buildGlow,
  tileGlow,
  mainReading,
  metricTile,
  navigationTiles,
  navigationRow,
  controlRow,
  valueStepper,
  disclosure,
  factRow,
  stateChip,
  notice,
  asyncState,
  formatHassNumber,
  humanizeState,
  UNAVAILABLE_TEXT,
  NOT_CONFIGURED_TEXT,
  FamilyFlowController,
  renderFamilyDialog,
} from "@bitosome/ha-card-ui";
import { cardStyles } from "./styles";
import {
  available,
  connected,
  controlRoles,
  controller,
  compressorWorks,
  controlDomain,
  configuredRooms,
  entityId,
  nextNumber,
  numeric,
  priority,
  readEntity,
  readingText,
  roles,
  validateConfig,
  type ControlRole,
  type Reading,
  type Role,
} from "./model";
import type { CardConfig, Entity, Hass, HistoryCard, Room } from "./types";

type MainPage = "home";
type DialogPage = "history" | "details" | "water" | "settings" | "rooms";
type Page = MainPage | DialogPage;
/** The colour of each kind of work: the header disc has it, and the glow of the tile it is for. */
const WORK_COLORS: Record<string, string> = {
  heat: "var(--status-heat-color)",
  water: "var(--family-active)",
  cool: "var(--status-cool-color)",
};
interface Pending {
  id: string;
  expected: number | string;
  attribute?: string;
  accepted: boolean;
  timer?: ReturnType<typeof setTimeout>;
}

@customElement("nibe-dashboard")
export class NibeDashboard extends LitElement {
  static styles = [designTokens, cardStyles];
  @property({ attribute: false }) hass?: Hass;
  @state() private config?: CardConfig;
  @state() private page: MainPage = "home";
  private flow = new FamilyFlowController<DialogPage>(this, {
    onClose: () => {
      this.expanded = [];
    },
  });
  /** Open sections of Details; they start closed whenever the page is opened. */
  @state() private expanded: string[] = [];
  @state() private feedback = "";
  @state() private failed = false;
  @state() private pending?: Pending;
  @state() private histories: HistoryCard[] = [];
  @state() private historyError = "";
  @state() private historyEmpty = false;
  private historyLoading = false;
  private generation = 0;

  setConfig(config: CardConfig) {
    this.config = validateConfig(config);
    this.flow.forceClose(false);
    this.cancelPending();
    this.generation++;
    this.histories = [];
    this.historyLoading = false;
    this.historyError = "";
    this.historyEmpty = false;
    this.feedback = "";
  }
  getCardSize() {
    return this.page === "home" ? 8 : 11;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }
  static async getConfigElement() {
    await import("./editor");
    return document.createElement("nibe-dashboard-editor");
  }
  static getStubConfig() {
    return { type: "custom:nibe-dashboard", title: "Heat pump", rooms: [] };
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.cancelPending();
    this.generation++;
    this.historyLoading = false;
  }
  protected updated(changed: PropertyValues) {
    if (changed.has("hass")) {
      this.acknowledge();
      for (const card of this.histories) card.hass = this.hass;
      // Managed roles resolve at runtime; retry once an entity appears.
      if (this.historyEmpty && this.historyGroups().length)
        this.historyEmpty = false;
    }
    if (
      this.flow.current === "history" &&
      !this.histories.length &&
      !this.historyLoading &&
      !this.historyError &&
      !this.historyEmpty
    )
      void this.loadHistory();
  }
  private roleId(role: Role) {
    return this.config ? entityId(this.config, role, this.hass) : undefined;
  }
  private get rooms() {
    return this.config ? configuredRooms(this.config, this.hass) : [];
  }
  private entity(role: Role): Entity | undefined {
    const id = this.roleId(role);
    return id ? this.hass?.states[id] : undefined;
  }
  private reading(role: Role): Reading {
    const id = this.roleId(role);
    return id
      ? readEntity(this.hass, id)
      : { value: NOT_CONFIGURED_TEXT, missing: true };
  }
  private cancelPending() {
    if (this.pending?.timer) clearTimeout(this.pending.timer);
    this.pending = undefined;
  }
  private canWrite(id?: string) {
    return (
      !this.config?.read_only &&
      connected(this.hass) &&
      !this.pending &&
      !!id &&
      available(this.hass?.states[id])
    );
  }
  private acknowledge() {
    const p = this.pending;
    if (!p?.accepted) return;
    const e = this.hass?.states[p.id];
    if (!available(e)) return;
    const actual = p.attribute ? e.attributes[p.attribute] : e.state;
    const matches =
      typeof p.expected === "number"
        ? numeric(actual) !== undefined &&
          Math.abs(Number(actual) - p.expected) < 1e-5
        : actual === p.expected;
    if (matches) {
      this.cancelPending();
      this.feedback =
        "Setting updated in Home Assistant. Pump response may take time.";
      this.failed = false;
    }
  }
  private async command(
    id: string,
    domain: string,
    action: string,
    data: Record<string, unknown>,
    expected: number | string,
    attribute?: string,
  ) {
    if (!this.canWrite(id) || !this.hass) return;
    const p: Pending = { id, expected, attribute, accepted: false };
    this.pending = p;
    this.failed = false;
    this.feedback = "Sending setting to Home Assistant…";
    p.timer = setTimeout(() => {
      if (this.pending !== p) return;
      this.cancelPending();
      this.feedback =
        "No confirmation received. Check the current setting before trying again.";
      this.failed = true;
    }, 15000);
    try {
      await this.hass.callService(domain, action, { entity_id: id, ...data });
      if (this.pending !== p) return;
      p.accepted = true;
      this.feedback = "Request accepted. Waiting for the entity to update…";
      this.acknowledge();
    } catch (error) {
      if (this.pending !== p) return;
      this.cancelPending();
      this.failed = true;
      this.feedback = `Setting failed: ${error instanceof Error ? error.message : "Home Assistant rejected the request"}`;
    }
  }
  private adjust(role: Exclude<ControlRole, "autopilot">, direction: number) {
    if (!controlRoles.has(role)) return;
    const id = this.roleId(role);
    const next = nextNumber(this.entity(role), direction);
    const domain = this.config
      ? controlDomain(this.config, role, this.hass)
      : undefined;
    if (id && domain && next !== undefined)
      void this.command(id, domain, "set_value", { value: next }, next);
  }
  private adjustRoom(room: Room, direction: number) {
    if (!this.rooms.some((r) => r.entity === room.entity)) return;
    const entity = this.hass?.states[room.entity];
    if (entity?.state === "off") return;
    const next = nextNumber(entity, direction, true);
    if (next !== undefined)
      void this.command(
        room.entity,
        "climate",
        "set_temperature",
        { temperature: next },
        next,
        "temperature",
      );
  }
  private moreInfo(id?: string) {
    // Pump register controls stay read-only, including their more-info affordance.
    if (
      !id ||
      !/^(sensor|binary_sensor|climate)\./.test(id) ||
      !this.hass?.states[id]
    )
      return;
    this.flow.handoff(() =>
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: id },
          bubbles: true,
          composed: true,
        }),
      ),
    );
  }
  private show(page: Page, opener?: HTMLElement) {
    if (page === "home") {
      this.flow.close();
      this.page = page;
    } else if (this.flow.active) {
      this.flow.push(page);
    } else {
      this.flow.open(page, opener);
    }
  }
  private feedbackMessage() {
    return this.feedback
      ? notice({
          message: this.feedback,
          tone: this.failed ? "error" : "neutral",
          className: "feedback",
        })
      : nothing;
  }
  private dialog() {
    const page = this.flow.current;
    if (!page) return nothing;
    const titles: Record<DialogPage, string> = {
      rooms: "Rooms",
      settings: "Settings",
      details: "Details",
      history: "History",
      water: "Hot water",
    };
    const content =
      page === "rooms"
        ? this.roomsPage()
        : page === "settings"
          ? this.settingsPage()
          : page === "details"
            ? this.detailsPage()
            : page === "water"
              ? this.waterPage()
              : this.historyPage();
    return renderFamilyDialog(this.flow, {
      title: titles[page],
      content: html`<div class="modal-content">
        ${this.notices()}${content}${this.feedbackMessage()}
      </div>`,
      wide: page === "history",
      long: page === "history",
    });
  }
  private stepper(role: Exclude<ControlRole, "autopilot">, unit?: string) {
    const entity = this.entity(role);
    const id = this.roleId(role);
    const number = available(entity) ? numeric(entity.state) : undefined;
    return valueStepper({
      label: roles[role][0],
      value: this.setpoint(number),
      unit: number === undefined ? undefined : unit,
      disabled:
        !this.canWrite(id) ||
        !this.config ||
        !controlDomain(this.config, role, this.hass),
      canDecrease: nextNumber(entity, -1) !== undefined,
      canIncrease: nextNumber(entity, 1) !== undefined,
      pending: !!id && this.pending?.id === id,
      onStep: (direction) => this.adjust(role, direction),
      className: `adjust-${role} ${number === undefined ? "missing" : ""}`,
    });
  }
  private setpoint(value?: number) {
    return value === undefined
      ? UNAVAILABLE_TEXT
      : formatHassNumber(this.hass, value, { maximumFractionDigits: 2 });
  }
  private notices() {
    const alarm = this.entity("alarm");
    const code = available(alarm) ? numeric(alarm.state) : undefined;
    const backend = this.config
      ? controller(this.config, this.hass)
      : undefined;
    const backendReason = humanizeState(
      backend?.attributes.error || backend?.attributes.interlock,
    );
    const broken = (
      this.config?.controller_entity
        ? []
        : (this.config?.watch_automations ?? [])
    ).filter((id) => this.hass?.states[id]?.state !== "on");
    return html`${this.config?.controller_entity && backend?.state !== "active"
      ? notice({
          tone: "warning",
          title: !backend
            ? "Controller unavailable"
            : backend.state === "monitor"
              ? "Monitor only"
              : "Controller blocked",
          message: !backend
            ? "Integration controls are unavailable; legacy helpers are not used as a fallback."
            : backend.state === "monitor"
              ? "The integration is observing without controlling the pump. Complete the ownership review before enabling it."
              : backendReason ||
                "Check the integration diagnostics before enabling control.",
        })
      : nothing}
    ${!connected(this.hass)
      ? notice({
          tone: "warning",
          title: "Home Assistant is disconnected",
          message: "Readings may be out of date, and controls are paused.",
        })
      : nothing}
    ${this.roleId("alarm") && code === undefined
      ? notice({
          tone: "warning",
          title: "Alarm status unavailable",
          message:
            "Check the pump display. Missing telemetry is not an all-clear.",
        })
      : nothing}
    ${code !== undefined && code !== 0
      ? notice({
          tone: "error",
          title:
            code === 181
              ? "Periodic hot-water boost failed"
              : `NIBE alarm ${code}`,
          message:
            code === 181
              ? "Alarm 181. A successful hygiene cycle has not been confirmed. Check the pump and the cause of the failure."
              : "Check the pump display and investigate the cause. This card will not reset the alarm.",
        })
      : nothing}
    ${this.entity("periodic_enabled")?.state === "off"
      ? notice({
          tone: "warning",
          title: "Periodic hot-water boost is disabled",
          message: "Review the hygiene schedule on the pump.",
        })
      : nothing}
    ${!this.config?.controller_entity &&
    this.roleId("autopilot") &&
    this.entity("autopilot")?.state !== "on"
      ? notice({
          tone: "warning",
          title: "Autopilot is not active",
          message: "Check the controller in Home Assistant settings.",
        })
      : nothing}
    ${broken.length
      ? notice({
          tone: "warning",
          title: "Controller needs attention",
          message: `${broken
            .map((id) =>
              String(this.hass?.states[id]?.attributes.friendly_name ?? id),
            )
            .join(
              ", ",
            )}: off or unavailable. Autopilot master alone does not prove the controllers are running.`,
        })
      : nothing}`;
  }
  /** What the pump works for now. Unknown while Home Assistant is disconnected: nothing is lit then. */
  private work() {
    const status = priority(this.entity("priority"));
    return connected(this.hass) &&
      compressorWorks(status.tone, this.entity("frequency"))
      ? status.tone
      : undefined;
  }
  private header() {
    const status = priority(this.entity("priority"));
    const work = this.work();
    return html`<header class="family-header">
      <span
        class="family-brand ${work ? "on" : ""}"
        style=${work ? `--family-brand-fill:${WORK_COLORS[work]}` : nothing}
        ><ha-icon aria-hidden="true" icon="mdi:heat-pump-outline"></ha-icon
      ></span>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${this.config?.title ?? "Heat pump"}</h1>
          ${stateChip({
            label: status.label,
            tone:
              status.tone === "idle" || !connected(this.hass)
                ? "neutral"
                : "accent",
            className: `state ${status.tone}`,
          })}
        </div>
        <div class="family-subtitle">
          ${this.config?.subtitle ?? "NIBE / room-aware comfort"}
        </div>
      </div>
      <button
        class="family-icon-button"
        data-page="settings"
        aria-label="Settings"
        title="Settings"
        aria-haspopup="dialog"
        @click=${(event: MouseEvent) =>
          this.show("settings", event.currentTarget as HTMLElement)}
      >
        <ha-icon aria-hidden="true" icon=${UI_ICONS.settings}></ha-icon>
      </button>
    </header>`;
  }
  private metric(options: {
    role: Role;
    label: string;
    /** For a third of a phone, where the label would take two lines. */
    shortLabel?: string;
    icon: string;
    /** The page behind the tile; without one it only shows the reading. */
    page?: Page;
    /** The compressor works for what is measured here. */
    on?: boolean;
  }) {
    const { role, label, page } = options;
    const configured = !!this.roleId(role);
    const reading = this.reading(role);
    const missing = configured && !!reading.missing;
    const on = options.on && !missing;
    const spoken = `${label}: ${readingText(reading)}${options.on ? ", heating now" : ""}`;
    return html`<div class="family-tile-wrap" data-metric=${role}>
      ${tileGlow(buildGlow(GLOW_COLORS.active, "static", on))}
      ${metricTile({
        label,
        shortLabel: options.shortLabel,
        icon: options.icon,
        value: configured ? reading.value : undefined,
        unit: reading.unit,
        available: !missing,
        note: configured ? undefined : NOT_CONFIGURED_TEXT,
        on,
        activeTone: "active",
        ariaLabel: page && `${spoken}. Open details`,
        hasPopup: page && "dialog",
        onClick:
          page &&
          ((event) => this.show(page, event.currentTarget as HTMLElement)),
      })}
    </div>`;
  }
  private home() {
    const work = this.work();
    const indoor = this.entity("indoor");
    const n = available(indoor) ? numeric(indoor.state) : undefined;
    const missing = n === undefined;
    const heating = work === "heat" && !missing;
    const disc = missing ? "unavailable" : heating ? "on" : "";
    return html`<div class="family-tile-wrap">
        ${tileGlow(buildGlow(GLOW_COLORS.heat, "static", heating))}
        <section class="family-surface comfort ${heating ? "on" : ""}">
          <div class="comfort-top">
            <span
              class="family-device-disc large ${disc}"
              data-device-tone="heat"
              ><ha-icon
                aria-hidden="true"
                icon=${missing
                  ? "mdi:alert-circle-outline"
                  : "mdi:home-thermometer-outline"}
              ></ha-icon
            ></span>
            ${mainReading({
              label: "Inside",
              value: missing
                ? undefined
                : formatHassNumber(this.hass, n, { digits: 1 }),
              unit: String(indoor?.attributes.unit_of_measurement ?? ""),
            })}
            ${this.config?.read_only
              ? stateChip({ label: "Read only" })
              : nothing}
          </div>
          ${this.roleId("target")
            ? controlRow({
                label: "Comfort target",
                secondary: "Autopilot reference",
                control: this.stepper("target"),
              })
            : nothing}
        </section>
      </div>
      <div class="family-tile-grid">
        ${this.metric({
          role: "hot_water",
          label: "Hot water",
          icon: "mdi:water-thermometer",
          page: "water",
          on: work === "water",
        })}
        ${this.roleId("outdoor")
          ? this.metric({
              role: "outdoor",
              label: "Outside",
              icon: "mdi:thermometer",
            })
          : nothing}
        ${this.metric({
          role: "circuit_power",
          label: "Electrical input",
          shortLabel: "Power",
          icon: "mdi:flash-outline",
          page: "details",
        })}
      </div>`;
  }
  private roomCard(room: Room) {
    const entity = this.hass?.states[room.entity];
    const valid = available(entity);
    const heating = valid && entity.attributes.hvac_action === "heating";
    const lit = heating && connected(this.hass);
    const current = valid
      ? numeric(entity.attributes.current_temperature)
      : undefined;
    const target = valid ? numeric(entity.attributes.temperature) : undefined;
    const name =
      room.name ?? String(entity?.attributes.friendly_name ?? room.entity);
    const state = !valid
      ? undefined
      : heating
        ? "Heat requested"
        : entity.state === "off"
          ? "Off"
          : entity.attributes.hvac_action === "idle"
            ? "Satisfied"
            : humanizeState(entity.attributes.hvac_action) || "State unknown";
    return html`<div class="family-tile-wrap" data-room=${room.entity}>
      ${tileGlow(buildGlow(GLOW_COLORS.heat, "static", lit))}
      <div class="family-surface family-group ${lit ? "on" : ""}">
        ${controlRow({
          label: name,
          icon: valid
            ? String(entity.attributes.icon ?? "mdi:thermostat")
            : "mdi:alert-circle-outline",
          tone: valid ? "neutral" : "error",
          on: lit,
          activeTone: "heat",
          secondary:
            current === undefined
              ? html`${UNAVAILABLE_TEXT}${state
                  ? html`<br />${state}`
                  : nothing}`
              : html`<span class="room-temp"
                    >${formatHassNumber(this.hass, current, {
                      digits: 1,
                    })}<span class="room-unit">°</span></span
                  ><span class="room-state">${state}</span>`,
          control: valueStepper({
            label: `${name} target`,
            value: this.setpoint(target),
            disabled: !this.canWrite(room.entity) || entity?.state === "off",
            canDecrease: nextNumber(entity, -1, true) !== undefined,
            canIncrease: nextNumber(entity, 1, true) !== undefined,
            pending: this.pending?.id === room.entity,
            className: target === undefined ? "missing" : "",
            onStep: (direction) => this.adjustRoom(room, direction),
          }),
        })}
      </div>
    </div>`;
  }
  private roomsPage() {
    if (!this.rooms.length)
      return notice({
        message:
          "Choose your room thermostats in the card editor to show them here. An explicitly selected controller supplies its configured rooms; nothing is controlled without a user action.",
      });
    return html`${this.rooms.map((room) => this.roomCard(room))}
      <p class="family-hint">
        Each room keeps its own target. A heat request indicates relay demand,
        not confirmed valve position or water flow.
      </p>`;
  }
  private fact(role: Role) {
    const id = this.roleId(role);
    if (!id) return nothing;
    const label = roles[role][0];
    const reading = this.reading(role);
    const info = /^(sensor|binary_sensor)\./.test(id) && !!this.entity(role);
    return factRow({
      label,
      ...reading,
      onClick: info ? () => this.moreInfo(id) : undefined,
      ariaLabel: `${label}: ${readingText(reading)}. Open history`,
    });
  }
  private facts(title: string, keys: Role[]) {
    if (!keys.some((role) => this.roleId(role))) return nothing;
    return html`<h3>${title}</h3>
      <div class="family-facts">${keys.map((role) => this.fact(role))}</div>`;
  }
  private group(title: string, keys: Role[]) {
    const facts = this.facts(title, keys);
    return facts === nothing
      ? nothing
      : html`<section class="family-surface family-group">${facts}</section>`;
  }
  /** Technical readings stay closed until they are asked for. */
  private section(label: string, icon: string, content: () => unknown) {
    const expanded = this.expanded.includes(label);
    return disclosure({
      label,
      icon,
      expanded,
      onToggle: () => {
        this.expanded = expanded
          ? this.expanded.filter((open) => open !== label)
          : [...this.expanded, label];
      },
      content: expanded
        ? html`<div class="family-group">${content()}</div>`
        : nothing,
    });
  }
  private waterPage() {
    return html`${this.group("Cylinder", ["hot_water", "tank_top"])}
      ${navigationRow({
        label: "View history",
        icon: UI_ICONS.history,
        hasPopup: false,
        onClick: () => this.show("history"),
      })}
      ${this.group("Periodic boost", [
        "periodic_enabled",
        "periodic_interval",
        "periodic_stop",
      ])}
      <p class="family-hint">
        These are readings and settings, not proof of a completed hygiene cycle.
        A hot tank top or no active alarm does not confirm success. Verify
        completion on the pump.
      </p>
      ${this.group("Available assistance", [
        "heater_permission",
        "heater_power",
        "allowance",
      ])}
      <p class="family-hint">
        Heater permission is a limit, not a request to consume that power. NIBE
        controls the hot-water cycle. This card does not change its schedule,
        temperatures or high-power mode.
      </p>`;
  }
  private detailsPage() {
    const watched = this.config?.watch_automations ?? [];
    return html`${this.group("Electrical input", [
        "circuit_power",
        "compressor_power",
        "heater_power",
        "heater_permission",
        "allowance",
        "mains_fresh",
      ])}
      <p class="family-hint">
        This page is read only. Whole-circuit input includes auxiliaries.
        Compressor input is only part of that total. Produced heat and COP are
        not inferred from electrical input; this setup has no verified thermal
        measurement.
      </p>
      ${this.group("Heat pump", [
        "mode",
        "frequency",
        "frequency_limit",
        "ready_zones",
      ])}
      ${this.section(
        "Heating circuit & source",
        "mdi:heating-coil",
        () =>
          html`${this.facts("Heating", [
              "supply",
              "return",
              "supply_target",
              "supply_ceiling",
              "offset",
              "degree_minutes",
              "pump_speed",
            ])}${this.facts("Ground source", [
              "brine_in",
              "brine_out",
              "brine_speed",
            ])}
            <p class="family-hint">
              The supply setting is a target ceiling, not a physical temperature
              cutoff. A frequency cap is permission, not actual speed.
            </p>`,
      )}
      ${this.section(
        "Protection & controller status",
        "mdi:shield-outline",
        () =>
          html`${this.facts("Protection", [
              "alarm",
              "hot_gas",
              "condenser",
              "warm_guard",
              "global_hold",
              "condenser_hold",
            ])}
            <p class="family-hint">
              Hold timestamps are shown as reported by Home Assistant. Condenser
              space-heating holds and global fault holds have different scope;
              neither is hardware protection.
            </p>
            ${watched.length
              ? html`<h3>Controller automations</h3>
                  <div class="family-facts">
                    ${watched.map((id) =>
                      factRow({
                        label: String(
                          this.hass?.states[id]?.attributes.friendly_name ?? id,
                        ),
                        ...readEntity(this.hass, id),
                      }),
                    )}
                  </div>`
              : nothing}`,
      )}`;
  }
  private settingsPage() {
    const configured = !!this.roleId("heater_cap") || !!this.roleId("bias");
    return html`${configured
        ? html`<section
            class="family-surface family-group"
            aria-label="Comfort settings"
          >
            ${this.roleId("heater_cap")
              ? controlRow({
                  label: "Heater allowance",
                  icon: "mdi:radiator",
                  secondary: "User cap",
                  control: this.stepper(
                    "heater_cap",
                    String(
                      this.entity("heater_cap")?.attributes
                        .unit_of_measurement ?? "kW",
                    ),
                  ),
                })
              : nothing}
            ${this.roleId("bias")
              ? controlRow({
                  label: "Heating trim",
                  icon: "mdi:tune-variant",
                  secondary: "Manual bias",
                  control: this.stepper("bias"),
                })
              : nothing}
          </section>`
        : notice({
            message: "Comfort controls are not configured for this card.",
          })}
      ${configured
        ? html`<p class="family-hint">
            Electrical limits still apply to the heater allowance. The trim is a
            manual bias for the room-aware controller.
          </p>`
        : nothing}
      <p class="family-hint">
        The house target is an autopilot reference, not a command to set every
        room to the same temperature. Room targets are separate.
      </p>
      <p class="family-hint">
        Compressor caps, curve offset and heater permission stay under
        controller ownership. Operating mode and periodic boost remain on the
        pump. Advanced controller tuning is available under Settings > Devices &
        services > NIBE Autopilot > Configure.
      </p>
      <p class="family-hint">
        Unavailable controls require an available comfort entity with numeric
        minimum, maximum and step. In read-only mode all card commands are
        disabled.
      </p>`;
  }
  private historyGroups() {
    const groups: [string, Role[]][] = [
      ["Temperatures", ["indoor", "hot_water", "tank_top"]],
      [
        "Electrical input",
        ["circuit_power", "compressor_power", "heater_power"],
      ],
      ["Compressor", ["frequency"]],
    ];
    return groups.flatMap(([title, keys]) => {
      const entities = keys
        .map((role) => ({ entity: this.roleId(role), name: roles[role][0] }))
        .filter((e) => e.entity && this.hass?.states[e.entity]);
      return entities.length ? [[title, entities] as const] : [];
    });
  }
  private async loadHistory() {
    if (!this.config || !this.hass || !this.isConnected) return;
    this.historyLoading = true;
    const generation = this.generation;
    try {
      if (!window.loadCardHelpers)
        throw new Error(
          "Home Assistant history cards are not available in this preview. Open this card in a dashboard to view recorded history.",
        );
      const helpers = await window.loadCardHelpers();
      if (generation !== this.generation || !this.isConnected) return;
      this.histories = this.historyGroups().map(([title, entities]) => {
        const card = helpers.createCardElement({
          type: "history-graph",
          title,
          hours_to_show: this.config!.history_hours ?? 24,
          entities,
        });
        card.hass = this.hass;
        return card;
      });
      // Nothing to graph is a configuration state, not a load failure.
      if (!this.histories.length) this.historyEmpty = true;
    } catch (error) {
      if (generation === this.generation)
        this.historyError =
          error instanceof Error
            ? error.message
            : "History could not be loaded.";
    } finally {
      if (generation === this.generation) {
        this.historyLoading = false;
        this.requestUpdate();
      }
    }
  }
  private historyPage() {
    const hours = this.config?.history_hours ?? 24;
    return html`${this.histories}
      ${this.historyError
        ? asyncState({
            state: "error",
            message: this.historyError,
            onRetry: () => {
              this.historyError = "";
            },
          })
        : this.historyEmpty
          ? asyncState({
              state: "empty",
              message: "No configured history entities are available.",
            })
          : !this.histories.length
            ? asyncState({ state: "loading", message: "Loading history…" })
            : nothing}
      <p class="family-hint">
        The last ${hours === 1 ? "hour" : `${hours} hours`}, recorded by Home
        Assistant. Gaps mean missing data, not zero. Tap a sensor in Details for
        its full history.
      </p>`;
  }
  protected render() {
    if (!this.config) return nothing;
    const pages: [Page, string, string][] = [
      ["rooms", "Rooms", "mdi:floor-plan"],
      ["history", "History", UI_ICONS.history],
      ["details", "Details", UI_ICONS.details],
    ];
    return html`<ha-card
        ><div class="root">
          ${this.header()} ${this.notices()}
          <main class="panel" aria-label=${`${this.page} panel`}>
            ${this.home()}
          </main>
          ${!this.flow.active ? this.feedbackMessage() : nothing}
          ${navigationTiles({
            label: "Heat pump sections",
            items: pages.map(([page, label, icon]) => ({
              id: page,
              label,
              icon,
              onClick: (event) =>
                this.show(page, event.currentTarget as HTMLElement),
            })),
          })}
        </div></ha-card
      >
      ${this.dialog()}`;
  }
}

window.customCards = window.customCards ?? [];
if (!window.customCards.some((card) => card.type === "nibe-dashboard"))
  window.customCards.push({
    type: "nibe-dashboard",
    name: "NIBE Dashboard",
    description:
      "Heat-pump comfort, hot water and clear diagnostics. Space Hub design, automation-owned controls.",
    preview: true,
  });
