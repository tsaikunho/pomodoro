<!-- 整頁的花園背景：天空、遠山、城堡、草地、柵欄、花叢 -->
<template>
	<svg aria-hidden="true" class="garden-scene" preserveAspectRatio="xMidYMax slice" viewBox="0 0 1200 700">
		<defs>
			<linearGradient id="scene-sky" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#8FD0F6" />
				<stop offset="0.6" stop-color="#DDF3FB" />
				<stop offset="1" stop-color="#FFF8E1" />
			</linearGradient>
			<linearGradient id="scene-meadow" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#CFE98F" />
				<stop offset="1" stop-color="#7FBA55" />
			</linearGradient>
			<g id="scene-flower">
				<ellipse v-for="n in 5" :key="n" cy="-8" rx="6" ry="8.5" :transform="`rotate(${n * 72})`" />
				<circle fill="#FFD655" r="4.5" />
			</g>
		</defs>

		<rect fill="url(#scene-sky)" height="700" width="1200" />

		<g v-for="(cloud, i) in CLOUDS" :key="i" :transform="`translate(${cloud[0]} ${cloud[1]}) scale(${cloud[2]})`">
			<g class="cloud" :style="{ animationDelay: `${i * -4}s` }">
				<path d="M-90 20 Q-105 -10 -65 -15 Q-55 -55 -10 -45 Q20 -75 55 -35 Q100 -40 95 -5 Q120 20 80 25 Z" fill="#fff" opacity="0.9" />
			</g>
		</g>

		<path d="M0 380 L130 285 L250 370 L400 270 L560 385 L760 300 L900 370 L1200 270 V700 H0 Z" fill="#B5DCE3" />
		<path d="M0 420 Q180 320 390 410 T760 420 Q930 260 1200 330 V700 H0 Z" fill="#A9D684" />

		<!-- 城堡 -->
		<g transform="translate(1025 255)">
			<path d="M-10 190 Q-90 150 -20 125 Q35 110 0 92" fill="none" stroke="#F3E3BC" stroke-width="14" />
			<g v-for="tower in TOWERS" :key="tower[0]" :transform="`translate(${tower[0]} ${tower[1]})`">
				<rect fill="#FBF0F4" :height="95 - tower[1]" width="26" x="-13" />
				<path d="M-18 0 L0 -46 L18 0 Z" fill="#E996B4" />
				<path d="M0 -46 V-60 L14 -55 L0 -50" fill="#F6C453" stroke="#F6C453" stroke-width="2" />
				<rect fill="#9CC3E0" height="14" rx="4" width="8" x="-4" y="12" />
			</g>
			<rect fill="#FFF8F4" height="50" width="112" x="-56" y="45" />
			<path d="M-11 95 V75 A11 11 0 0 1 11 75 V95 Z" fill="#C58B9F" />
		</g>

		<g v-for="(bush, i) in BUSHES" :key="i" :transform="`translate(${bush[0]} ${bush[1]}) scale(${bush[2]})`">
			<circle cx="-30" cy="8" fill="#6FB368" r="28" />
			<circle cy="-8" fill="#82C173" r="38" />
			<circle cx="34" cy="10" fill="#64A961" r="27" />
		</g>

		<path d="M0 505 Q250 455 560 495 T1200 475 V700 H0 Z" fill="url(#scene-meadow)" />
		<path d="M640 560 Q820 590 770 640 Q730 675 800 710 H900 Q820 670 870 630 Q910 575 690 545 Z" fill="#F2DEAE" />

		<!-- 白色柵欄 -->
		<g fill="#FFFDF6" stroke="#DCCFB4">
			<rect height="7" width="1200" y="520" />
			<path v-for="n in 40" :key="n" :d="`M${n * 31 - 25} 552 V510 l7 -9 l7 9 V552 Z`" />
		</g>

		<!-- 花叢 -->
		<g v-for="(f, i) in FLOWERS" :key="i" :transform="`translate(${f.x} ${f.y}) scale(${f.size})`">
			<ellipse cx="-9" cy="9" fill="#5E9F45" rx="13" ry="6" transform="rotate(30 -9 9)" />
			<use :fill="f.color" href="#scene-flower" />
		</g>
	</svg>
</template>

<script setup>
// [x, y, 縮放]
const CLOUDS = [
	[170, 215, 1.1],
	[470, 170, 0.7],
	[830, 200, 0.9],
	[1150, 175, 0.7],
]
const BUSHES = [
	[40, 455, 1.4],
	[150, 478, 1],
	[360, 468, 0.8],
	[870, 462, 0.9],
	[1110, 450, 1.3],
	[1190, 480, 1.1],
]
// 城堡尖塔 [x, 屋簷高度]
const TOWERS = [
	[-52, 20],
	[52, 20],
	[-24, -5],
	[26, 0],
	[2, -30],
]

const COLORS = ['#F7A8C0', '#FFFFFF', '#B8A4EC', '#FFD96A', '#F58DAA', '#93B8F2']

// 左右兩側花叢密，中間只有零星小花
const FLOWERS = Array.from({ length: 90 }, (_, i) => {
	const onLeft = i % 2 === 0
	const spread = (i * 37) % 230
	const isMiddle = i >= 72
	return {
		x: isMiddle ? 260 + ((i * 139) % 700) : onLeft ? spread : 1200 - spread,
		y: isMiddle ? 570 + ((i * 53) % 125) : 700 - ((i * 29) % 130) * (1 - spread / 330),
		size: isMiddle ? 0.55 : 0.9 + ((i * 7) % 10) / 14,
		color: COLORS[i % COLORS.length],
	}
}).sort((a, b) => a.y - b.y)
</script>

<style scoped>
.garden-scene {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	pointer-events: none;
}

.cloud {
	animation: drift 14s ease-in-out infinite alternate;
}

@keyframes drift {
	to {
		transform: translateX(30px);
	}
}

@media (prefers-reduced-motion: reduce) {
	.cloud {
		animation: none;
	}
}
</style>
