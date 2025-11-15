/*! Toast Notification v2.0 - CDN Ready */
(function(global) {
  'use strict';

  // Konfigurasi default
  const defaults = {
    duration: 3000,
    position: 'top-right', // top-right, top-left, bottom-right, bottom-left, top-center, bottom-center
    maxToasts: 5
  };

  const positions = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2'
  };

  class ToastNotification {
    constructor() {
      this.container = null;
      this.toasts = [];
      this.initContainer();
    }

    initContainer() {
      let container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'fixed z-50 flex flex-col space-y-2 pointer-events-none';
        document.body.appendChild(container);
      }
      this.container = container;
      this.updatePosition(defaults.position);
    }

    updatePosition(position) {
      const posClass = positions[position] || positions['top-right'];
      this.container.className = `fixed z-50 flex flex-col space-y-2 pointer-events-none ${posClass}`;
    }

    createToast(message, type, duration) {
      // Batasi jumlah toast
      if (this.toasts.length >= defaults.maxToasts) {
        this.toasts[0].remove();
      }

      const toast = document.createElement('div');
      toast.className = 'w-full max-w-xs p-4 rounded-lg shadow-xl bg-white flex items-center space-x-3 pointer-events-auto transform transition-all duration-300 ease-in-out opacity-0 translate-x-8';

      const icons = {
        success: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
        error: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />',
        info: '<path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />'
      };

      const colors = {
        success: 'text-green-500 bg-green-100',
        error: 'text-red-500 bg-red-100',
        info: 'text-blue-500 bg-blue-100'
      };

      const iconSvg = icons[type] || icons.info;
      const iconColor = colors[type] || colors.info;

      toast.innerHTML = `
        <div class="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 ${iconColor} rounded-lg">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="${iconSvg}"></path></svg>
        </div>
        <div class="ms-3 text-sm font-medium text-gray-900 flex-1">${message}</div>
        <button type="button" class="ms-auto -mx-1.5 -my-1.5 text-gray-400 hover:text-gray-900 rounded-lg p-1.5 hover:bg-gray-100 inline-flex h-8 w-8">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      `;

      // Animasi masuk
      this.container.appendChild(toast);
      setTimeout(() => toast.classList.remove('opacity-0', 'translate-x-8'), 10);
      setTimeout(() => toast.classList.add('opacity-100', 'translate-x-0'), 10);

      // Event close
      toast.querySelector('button').addEventListener('click', () => this.removeToast(toast));

      // Auto remove
      const timeout = setTimeout(() => this.removeToast(toast), duration || defaults.duration);

      // Simpan referensi
      this.toasts.push({ element: toast, timeout });

      return toast;
    }

    removeToast(toast) {
      const index = this.toasts.findIndex(t => t.element === toast);
      if (index === -1) return;

      clearTimeout(this.toasts[index].timeout);
      toast.classList.add('opacity-0', 'translate-x-8');
      setTimeout(() => {
        toast.remove();
        this.toasts.splice(index, 1);
      }, 300);
    }

    show(message, type = 'info', duration = null) {
      return this.createToast(message, type, duration || defaults.duration);
    }

    config(options) {
      Object.assign(defaults, options);
      if (options.position) this.updatePosition(options.position);
      if (options.maxToasts) defaults.maxToasts = options.maxToasts;
    }
  }

  // Expose globally
  const Toast = new ToastNotification();
  global.Toast = Toast;

  // Auto init saat DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {});
  }

})(window);
