import {
  ActionHandlerEvent,
  HomeAssistant,
  LovelaceCard,
  LovelaceCardEditor,
  getLovelace,
  handleAction,
  hasAction,
} from 'custom-card-helpers';
import { CSSResultGroup, LitElement, PropertyValues, TemplateResult, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { actionHandler } from '../../action-handler-directive';
import { CARD_VERSION } from '../../const';
import { localize } from '../../localize/localize';
import type { BoilerplateCardConfig } from '../../types';

console.info(
  `%c BOILERPLATE-CARD %c ${localize('common.version')} ${CARD_VERSION} `,
  'color: orange; font-weight: bold; background: black',
  'color: white; font-weight: bold; background: dimgray',
);

// Register the card with the card picker UI.
window.customCards ??= [];
window.customCards.push({
  type: 'boilerplate-card',
  name: 'Boilerplate Card',
  description: 'A template custom card for you to create something awesome',
});

@customElement('boilerplate-card')
export class BoilerplateCard extends LitElement implements LovelaceCard {
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import('./boilerplate-card-editor');
    return document.createElement('boilerplate-card-editor');
  }

  public static getStubConfig(): Record<string, unknown> {
    return {};
  }

  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: BoilerplateCardConfig;

  public setConfig(config: BoilerplateCardConfig): void {
    // TODO Check for required fields and that they are of the proper format
    if (!config) {
      throw new Error(localize('common.invalid_configuration'));
    }

    if (config.test_gui) {
      getLovelace().setEditMode(true);
    }

    // Set config defaults
    this._config = {
      name: 'Boilerplate',
      ...config,
    };
  }

  public getCardSize(): number {
    return 5;
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this._config || !this.hass) {
      return false;
    }

    if (changedProps.has('_config')) {
      return true;
    }

    if (this._config?.entity) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (oldHass) {
        return oldHass.states[this._config.entity] !== this.hass.states[this._config.entity];
      }
      return true;
    } else {
      return false;
    }
  }

  private _handleAction(ev: ActionHandlerEvent): void {
    if (this.hass && this._config && ev.detail.action) {
      handleAction(this, this.hass, this._config, ev.detail.action);
    }
  }

  private _showWarning(warning: string): TemplateResult {
    return html`<hui-warning>${warning}</hui-warning>`;
  }

  private _showError(error: string): TemplateResult {
    const errorCard = document.createElement('hui-error-card');
    errorCard.setConfig({
      type: 'error',
      error,
      origConfig: this._config,
    });

    return html`${errorCard}`;
  }

  protected render(): TemplateResult | typeof nothing | void {
    // TODO Check for stateObj or other necessary things and render a warning if missing
    if (!this._config) {
      return nothing;
    }

    if (this._config.show_warning) {
      return this._showWarning(localize('common.show_warning'));
    }

    if (this._config.show_error) {
      return this._showError(localize('common.show_error'));
    }

    return html`
      <ha-card
        .header=${this._config.name}
        @action=${this._handleAction}
        .actionHandler=${actionHandler({
          hasHold: hasAction(this._config.hold_action),
          hasDoubleClick: hasAction(this._config.double_tap_action),
        })}
        tabindex="0"
        .label=${`Boilerplate: ${this._config.entity || 'No Entity Defined'}`}
      ></ha-card>
    `;
  }

  static get styles(): CSSResultGroup {
    return css``;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'boilerplate-card': BoilerplateCard;
  }
}
