import { Element, Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'rainbow-button',
  styleUrl: 'rainbow-button.css',
  shadow: true,
})
export class RainbowButton {
  @Element() element: HTMLElement;

  /** Вариант типа элемента */
  @Prop() variant: 'filled' | 'tonal' | 'outlined' | 'elevated' | 'text' = 'filled';

  /** Вариант формы элемента */
  @Prop() shape: 'round' | 'square' = 'round';

  /** Ширина элемента */
  @Prop() fullWidth: boolean = false;

  /** Вариант размера элемента */
  @Prop() size: 'xsmall' | 'small' | 'medium' | 'large' = 'medium';

  /** Отображать ли индикатор загрузки */
  @Prop() loading: boolean = false;

  /** Доступность элемента для взаимодействия */
  @Prop() disabled: boolean = false;

  /** Нативный тип элемента  */
  @Prop() type: 'button' | 'submit' = 'button';

  /** ID внешней формы, необходим при type=submit */
  @Prop() formId?: string | undefined;

  /** Название иконки */
  @Prop() icon?: string | undefined;

  // Находим связанную форму
  private findForm(): HTMLFormElement | null {
    if (this.formId) {
      return document.querySelector<HTMLFormElement>(`#${this.formId}`);
    }

    return this.element.closest('form');
  }

  private handleClick = (e: MouseEvent) => {
    if (this.disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    if (this.type !== 'submit') return;

    // При type=submit вызываем событие submit у родительской form

    const form = this.findForm();

    if (!form) return;

    e.preventDefault();

    const submitEvent = new Event('submit', {
      bubbles: true,
      cancelable: true,
    });

    if (form.dispatchEvent(submitEvent)) {
      form.submit();
    }
  };

  render() {
    const elementClassMap = {
      'btn': true,
      'btn--stretch': this.fullWidth,
      [`btn--${this.variant}`]: true,
      [`btn--${this.shape}`]: true,
      [`btn--${this.size}`]: true,
    };

    const progressSize = {
      xsmall: 20,
      small: 20,
      medium: 24,
      large: 32,
    }[this.size];

    return (
      <button type={this.type} class={elementClassMap} disabled={this.disabled} form={this.formId} onClick={this.handleClick}>
        {this.loading ? <rainbow-circular-progress size={progressSize} /> : [this.icon && <rainbow-icon name={this.icon} size={this.size} />, <slot />]}
      </button>
    );
  }
}
