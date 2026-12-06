(() => {
	const key = 'starlight-theme';
	const root = document.documentElement;
	const media = window.matchMedia('(prefers-color-scheme: dark)');

	function stored() {
		try {
			const val = localStorage.getItem(key);
			return val === 'dark' || val === 'light' ? val : null;
		} catch {
			return null;
		}
	}

	function resolve() {
		return stored() || (media.matches ? 'dark' : 'light');
	}

	function apply(theme) {
		root.dataset.theme = theme;
		const btn = document.getElementById('theme-toggle');
		if (!btn) return;
		const isDark = theme === 'dark';
		btn.setAttribute('aria-pressed', String(isDark));
		btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
		const label = btn.querySelector('.theme-label');
		if (label) label.textContent = isDark ? 'Light' : 'Dark';
	}

	apply(resolve());

	document.addEventListener('DOMContentLoaded', () => {
		apply(resolve());
		const btn = document.getElementById('theme-toggle');
		if (!btn) return;
		btn.addEventListener('click', () => {
			const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
			try {
				localStorage.setItem(key, next);
			} catch {
				// Ignore storage failures in restricted browsing modes.
			}
			apply(next);
		});
	});

	media.addEventListener('change', () => {
		if (!stored()) apply(resolve());
	});
})();
