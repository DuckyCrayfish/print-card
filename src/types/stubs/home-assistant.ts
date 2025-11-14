import { HomeAssistant, LovelaceBadgeConfig, LovelaceCard, LovelaceCardConfig } from 'custom-card-helpers';
import { TemplateResult } from 'lit';

export interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
}

export interface LovelaceBadge extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: LovelaceBadgeConfig): void;
}

export interface LovelaceHeaderFooterConfig {
  type: 'buttons' | 'graph' | 'picture';
}

export interface LovelaceHeaderFooter extends HTMLElement {
  hass?: HomeAssistant;
  type: 'header' | 'footer';
  getCardSize(): number | Promise<number>;
  setConfig(config: LovelaceHeaderFooterConfig): void;
}

export type LovelaceRowConfig = unknown;

export interface LovelaceRow extends HTMLElement {
  hass?: HomeAssistant;
  preview?: boolean;
  setConfig(config: LovelaceRowConfig);
}

export type LovelaceElementConfig = unknown;

export interface LovelaceElement extends HTMLElement {
  hass?: HomeAssistant;
  preview?: boolean;
  setConfig(config: LovelaceElementConfig): void;
}

export interface EnterCodeDialogParams {
  codeFormat: 'text' | 'number';
  codePattern?: string;
  submitText?: string;
  cancelText?: string;
  title?: string;
  submit?: (code?: string) => void;
  cancel?: () => void;
}

interface BaseDialogBoxParams {
  confirmText?: string;
  text?: string | TemplateResult;
  title?: string;
  warning?: boolean;
}

export interface AlertDialogParams extends BaseDialogBoxParams {
  confirm?: () => void;
}

export interface ConfirmationDialogParams extends BaseDialogBoxParams {
  dismissText?: string;
  confirm?: () => void;
  cancel?: () => void;
  destructive?: boolean;
}

export interface PromptDialogParams extends BaseDialogBoxParams {
  inputLabel?: string;
  dismissText?: string;
  inputType?: string;
  defaultValue?: string;
  placeholder?: string;
  confirm?: (out?: string) => void;
  cancel?: () => void;
  inputMin?: number | string;
  inputMax?: number | string;
}

export interface DialogBoxParams extends ConfirmationDialogParams, PromptDialogParams {
  confirm?: (out?: string) => void;
  confirmation?: boolean;
  prompt?: boolean;
}

export interface CardHelpers {
  showEnterCodeDialog(element: HTMLElement, dialogParams: EnterCodeDialogParams): Promise<string | null>;
  showAlertDialog(element: HTMLElement, dialogParams: AlertDialogParams): Promise<unknown>;
  showConfirmationDialog(element: HTMLElement, dialogParams: ConfirmationDialogParams): Promise<boolean>;
  showPromptDialog(element: HTMLElement, dialogParams: PromptDialogParams): Promise<null | string>;
  importMoreInfoControl(type: string): void;
  createBadgeElement(config: LovelaceBadgeConfig): LovelaceBadge;
  createCardElement(config: LovelaceCardConfig): LovelaceCard;
  createHeaderFooterElement(config: LovelaceHeaderFooterConfig): LovelaceHeaderFooter;
  createHuiElement(config: LovelaceElementConfig): LovelaceElement;
  createRowElement(config: LovelaceRowConfig): LovelaceRow;
}

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
    loadCardHelpers: () => Promise<CardHelpers>;
  }

  interface HTMLElementTagNameMap {
    'hui-error-card': LovelaceCard;
  }
}
