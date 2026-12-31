<!-- 摩天輪倒數計時器：轉一圈代表一次專注，中間放時間 -->
<template>
	<div class="ferris">
		<svg aria-hidden="true" viewBox="0 0 440 480">
			<g class="spin" :style="{ transform: `rotate(${angle}deg)` }">
				<circle cx="220" cy="215" fill="none" r="170" stroke="#F4C865" stroke-width="9" />
				<circle cx="220" cy="215" fill="none" r="132" stroke="#F8D98A" stroke-width="5" />
				<line v-for="(p, i) in POSITIONS" :key="i" stroke="#F4C865" stroke-width="6" x1="220" :x2="p.x" y1="215" :y2="p.y" />
				<circle v-for="n in 40" :key="n" class="bulb" :cx="220 + 170 * Math.cos((n * Math.PI) / 20)" :cy="215 + 170 * Math.sin((n * Math.PI) / 20)" r="3" />
			</g>

			<!-- 支架 -->
			<g stroke="#D99A78" stroke-linecap="round" stroke-width="16">
				<line x1="220" x2="145" y1="220" y2="452" />
				<line x1="220" x2="295" y1="220" y2="452" />
				<line x1="175" x2="265" y1="362" y2="362" />
			</g>
			<g fill="#73B35B">
				<ellipse v-for="n in 14" :key="n" :cx="n % 2 ? 214 - n * 5 : 226 + n * 5" :cy="270 + n * 12" rx="10" ry="5" :transform="`rotate(${n * 47} ${n % 2 ? 214 - n * 5 : 226 + n * 5} ${270 + n * 12})`" />
			</g>
			<rect fill="#E9C9A0" height="14" rx="7" width="230" x="105" y="448" />

			<!-- 車廂：位置跟著輪子轉，車廂本身保持直立 -->
			<g class="spin" :style="{ transform: `rotate(${angle}deg)` }">
				<g v-for="(p, i) in POSITIONS" :key="i" :transform="`translate(${p.x} ${p.y})`">
					<g class="cabin" :style="{ transform: `rotate(${-angle}deg)` }">
						<circle fill="#D9A441" r="5" />
						<path d="M-30 18 Q-28 -4 0 -4 Q28 -4 30 18 Z" :fill="i % 2 ? '#F7CF5E' : '#F59DB3'" />
						<path d="M-18 16 Q-14 0 -4 -3 M18 16 Q14 0 4 -3" fill="none" stroke="#FFF4DC" stroke-width="4" />
						<rect fill="#FFF3C9" height="22" width="44" x="-22" y="18" />
						<path d="M-22 18 V40 M0 18 V40 M22 18 V40" stroke="#D9A441" stroke-width="3" />
						<rect fill="#F2BE55" height="14" rx="6" width="52" x="-26" y="36" />
					</g>
				</g>
			</g>

			<!-- 蝴蝶結 -->
			<g fill="#F59DB3" stroke="#DF7390" stroke-width="2" transform="translate(220 318)">
				<path d="M0 0 Q-48 -30 -40 6 Q-35 24 0 0 Q35 24 40 6 Q48 -30 0 0 Z" />
				<path d="M-4 4 L-22 42 L-6 36 L0 8 L6 36 L22 42 L4 4 Z" />
				<circle r="9" />
			</g>
		</svg>

		<div class="ferris-card">
			<slot />
		</div>
	</div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	// 專注進度 0 ~ 1
	progress: {
		type: Number,
		default: 0,
	},
})

const POSITIONS = Array.from({ length: 10 }, (_, i) => {
	const rad = (i * Math.PI) / 5 - Math.PI / 2
	return { x: 220 + 170 * Math.cos(rad), y: 215 + 170 * Math.sin(rad) }
})

const angle = computed(() => props.progress * 360)
</script>

<style scoped>
.ferris {
	position: relative;
	width: 100%;
	container-type: inline-size;
}

svg {
	display: block;
	width: 100%;
	height: auto;
	overflow: visible;
}

.spin {
	transform-origin: 220px 215px;
	transition: transform 1s linear;
}

.cabin {
	transition: transform 1s linear;
}

.bulb {
	fill: #fffbe0;
}

/* 中心點對齊輪軸 (215 / 480) */
.ferris-card {
	position: absolute;
	top: 44.8%;
	left: 50%;
	width: 54%;
	transform: translate(-50%, -50%);
}

@media (prefers-reduced-motion: reduce) {
	.spin,
	.cabin {
		transition: none;
	}
}
</style>
