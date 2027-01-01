import { Injectable } from '@angular/core';

type ToastVariant = 'success' | 'danger' | 'warning' | 'info';

/**
 * Shows Bootstrap toasts in the bottom-right corner.
 *
 * This replaces ngx-toastr, which has no release that supports the Angular
 * version this app runs on. It renders the same Bootstrap markup the app
 * already loads, so there is no extra stylesheet and no dependency to keep
 * in step with Angular.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly timeoutMs = 5000;

  success(message: string, title?: string): void {
    this.show(message, title, 'success');
  }

  error(message: string, title?: string): void {
    this.show(message, title, 'danger');
  }

  warning(message: string, title?: string): void {
    this.show(message, title, 'warning');
  }

  info(message: string, title?: string): void {
    this.show(message, title, 'info');
  }

  private show(message: string, title: string | undefined, variant: ToastVariant): void {
    if (this.isDuplicate(message)) {
      return;
    }

    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-bg-${variant} border-0 show`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    toast.dataset['message'] = message;

    const row = document.createElement('div');
    row.className = 'd-flex';

    const body = document.createElement('div');
    body.className = 'toast-body';

    if (title) {
      const heading = document.createElement('strong');
      heading.className = 'd-block';
      heading.textContent = title;
      body.appendChild(heading);
    }

    const text = document.createElement('span');
    text.textContent = message;
    body.appendChild(text);

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn-close btn-close-white me-2 m-auto';
    close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', () => toast.remove());

    row.append(body, close);
    toast.appendChild(row);
    this.container().appendChild(toast);

    window.setTimeout(() => toast.remove(), this.timeoutMs);
  }

  private container(): HTMLElement {
    let container = document.querySelector<HTMLElement>('.toast-container.position-fixed');

    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      document.body.appendChild(container);
    }

    return container;
  }

  private isDuplicate(message: string): boolean {
    return Array.from(document.querySelectorAll<HTMLElement>('.toast-container .toast')).some(
      toast => toast.dataset['message'] === message
    );
  }
}
