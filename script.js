/**
 * Fungsi untuk menampilkan toast notification.
 * @param {string} message - Pesan yang akan ditampilkan.
 * @param {'success' | 'error' | 'info'} type - Jenis toast (mempengaruhi ikon dan warna).
 * @param {number} duration - Durasi toast dalam milidetik (ms).
 */
function showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    
    const baseClasses = [
        'w-full', 'max-w-xs', 'p-4', 'rounded-lg', 'shadow-lg', 
        'text-gray-500', 'bg-white', 'flex', 'items-center', 'space-x-3',
        'transition-all', 'duration-300', 'ease-in-out'
    ];
    
    const initialStateClasses = ['opacity-0', 'transform', 'translate-x-full'];
    const finalStateClasses = ['opacity-100', 'transform', 'translate-x-0'];

    toast.classList.add(...baseClasses, ...initialStateClasses);

    let iconSvg = '';
    let iconClasses = '';

    switch (type) {
        case 'success':
            iconSvg = `<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />`;
            iconClasses = 'text-green-500 bg-green-100';
            break;
        case 'error':
            iconSvg = `<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />`;
            iconClasses = 'text-red-500 bg-red-100';
            break;
        case 'info':
        default:
            iconSvg = `<path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />`;
            iconClasses = 'text-blue-500 bg-blue-100';
            break;
    }

    toast.innerHTML = `
        <div class="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 ${iconClasses} rounded-lg">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${iconSvg}</svg>
        </div>
        <div class="ms-3 text-sm font-normal">${message}</div>
        <button type="button" class="ms-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8" data-dismiss-target="toast">
            <span class="sr-only">Close</span>
            <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove(...initialStateClasses);
        toast.classList.add(...finalStateClasses);
    }, 10);
    
    const removeToast = () => {
        toast.classList.remove(...finalStateClasses);
        toast.classList.add(...initialStateClasses);
        setTimeout(() => {
            toast.remove();
        }, 300);
    };

    setTimeout(removeToast, duration);

    const closeButton = toast.querySelector('[data-dismiss-target="toast"]');
    closeButton.addEventListener('click', removeToast);
}

// Tambahkan Event Listener di sini, tapi pastikan DOM sudah siap
document.addEventListener('DOMContentLoaded', () => {
    // Kita harus memindahkan listener ke sini karena script 'defer'
    // dieksekusi setelah parsing HTML, tapi kita ingin aman.
    const successBtn = document.getElementById('showSuccess');
    const errorBtn = document.getElementById('showError');
    const infoBtn = document.getElementById('showInfo');

    if (successBtn) {
        successBtn.addEventListener('click', () => {
            showToast('Berhasil! Data Anda telah disimpan.', 'success');
        });
    }
    if (errorBtn) {
        errorBtn.addEventListener('click', () => {
            showToast('Gagal! Terjadi kesalahan server.', 'error');
        });
    }
    if (infoBtn) {
        infoBtn.addEventListener('click', () => {
            showToast('Info: Pembaruan sistem akan dijadwalkan.', 'info');
        });
    }
});
