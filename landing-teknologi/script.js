// Mobile menu toggle
const hamburgerButton = document.getElementById('hamburger')
const menu = document.querySelector('.menu')
if (hamburgerButton) {
	hamburgerButton.addEventListener('click', () => {
		const isOpen = menu.style.display === 'block'
		menu.style.display = isOpen ? 'none' : 'block'
		hamburgerButton.setAttribute('aria-expanded', (!isOpen).toString())
	})
}

// Dynamic year
const yearSpan = document.getElementById('year')
if (yearSpan) yearSpan.textContent = new Date().getFullYear().toString()

// Copy to clipboard
const copyButton = document.getElementById('copy')
if (copyButton) {
	copyButton.addEventListener('click', async () => {
		const code = document.getElementById('snippet')?.innerText ?? ''
		try {
			await navigator.clipboard.writeText(code)
			copyButton.textContent = 'Tersalin!'
			setTimeout(() => (copyButton.textContent = 'Salin'), 1500)
		} catch (e) {
			console.error('Gagal menyalin', e)
		}
	})
}

// Demo preview simulation
const previewContent = document.getElementById('preview-content')
if (previewContent) {
	const phases = [
		'Inisialisasi klien...',
		'Memvalidasi kunci API...',
		'Mengirim event signup...',
		'Event diproses ✔',
		'Selesai.'
	]
	let index = 0
	const interval = setInterval(() => {
		previewContent.textContent = phases[index]
		index += 1
		if (index >= phases.length) clearInterval(interval)
	}, 900)
}

// Hero background animation (particles)
const canvas = document.getElementById('hero-bg')
if (canvas instanceof HTMLCanvasElement) {
	const ctx = canvas.getContext('2d')
	let width = canvas.width = canvas.offsetWidth
	let height = canvas.height = canvas.offsetHeight

	const dpr = Math.min(window.devicePixelRatio || 1, 2)
	canvas.width = width * dpr
	canvas.height = height * dpr
	ctx?.scale(dpr, dpr)

	const particles = Array.from({ length: 42 }, () => ({
		x: Math.random() * width,
		y: Math.random() * height,
		size: 1 + Math.random() * 2,
		opacity: 0.2 + Math.random() * 0.6,
		speedX: (Math.random() - 0.5) * 0.5,
		speedY: (Math.random() - 0.5) * 0.5
	}))

	function resize() {
		width = canvas.offsetWidth
		height = canvas.offsetHeight
		canvas.width = width * dpr
		canvas.height = height * dpr
		ctx?.scale(dpr, dpr)
	}
	window.addEventListener('resize', resize)

	function draw() {
		if (!ctx) return
		ctx.clearRect(0, 0, width, height)
		ctx.fillStyle = 'rgba(0, 209, 255, 0.7)'
		for (const p of particles) {
			p.x += p.speedX
			p.y += p.speedY
			if (p.x < 0 || p.x > width) p.speedX *= -1
			if (p.y < 0 || p.y > height) p.speedY *= -1
			ctx.globalAlpha = p.opacity
			ctx.beginPath()
			ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
			ctx.fill()
		}
		ctx.globalAlpha = 0.2
		ctx.strokeStyle = 'rgba(139, 92, 246, 0.4)'
		for (let i = 0; i < particles.length; i++) {
			for (let j = i + 1; j < particles.length; j++) {
				const a = particles[i]
				const b = particles[j]
				const dx = a.x - b.x
				const dy = a.y - b.y
				const dist = Math.hypot(dx, dy)
				if (dist < 120) {
					ctx.lineWidth = 1;
					ctx.beginPath()
					ctx.moveTo(a.x, a.y)
					ctx.lineTo(b.x, b.y)
					ctx.stroke()
				}
			}
		}
		requestAnimationFrame(draw)
	}
	draw()
}