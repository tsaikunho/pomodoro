<template>
	<svg :aria-label="label" class="scene" :class="scene" role="img" viewBox="0 0 800 420">
		<defs>
			<linearGradient id="sky-night" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#17153B" />
				<stop offset="1" stop-color="#4C3F91" />
			</linearGradient>
			<linearGradient id="sky-ball" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#4A2560" />
				<stop offset="1" stop-color="#F2996E" />
			</linearGradient>
			<!-- 仙女的身體 -->
			<g id="fairy-body">
				<ellipse cx="-11" cy="0" fill="#CFE8FF" opacity="0.75" rx="12" ry="7" transform="rotate(30)" />
				<ellipse cx="-11" cy="6" fill="#CFE8FF" opacity="0.6" rx="10" ry="5" transform="rotate(-20)" />
				<path d="M0 -4 L-10 22 H10 Z" fill="#9AD0F5" />
				<circle cy="-10" fill="#FFE0C7" r="8" />
				<path d="M-9 -9 A9 9 0 0 1 9 -9 Q0 -16 -9 -9 Z" fill="#F2C14E" />
			</g>
			<!-- 仙女醒著時的眼睛和魔杖 -->
			<g id="fairy-awake">
				<circle cx="4" cy="-9" fill="#4A1518" r="1.4" />
				<path d="M4 4 L20 -6" stroke="#FFF6E0" stroke-width="2" />
				<path
					d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
					fill="#FFD66B"
					transform="translate(22 -8)"
				/>
			</g>
		</defs>

		<!-- 天空：休息時淡入暖色 -->
		<rect fill="url(#sky-night)" height="420" width="800" />
		<rect class="sky-ball" fill="url(#sky-ball)" height="420" width="800" />

		<!-- 星星與月亮 -->
		<circle
			v-for="(star, idx) in STARS"
			:key="idx"
			class="star"
			:cx="star[0]"
			:cy="star[1]"
			:r="star[2]"
			:style="{ animationDelay: `${idx * -0.7}s` }"
		/>
		<!-- 彩蛋：連點月亮 5 下 -->
		<g class="moon" @click="onMoonClick">
			<circle cx="130" cy="85" fill="#FFD66B" opacity="0.15" r="52" />
			<circle cx="130" cy="85" fill="#FFE9A8" r="36" />
			<circle cx="118" cy="76" fill="#F5D583" r="7" />
			<circle cx="142" cy="97" fill="#F5D583" r="5" />
		</g>

		<!-- 遠山與森林 -->
		<path d="M0 300 Q140 210 300 285 T560 270 T800 260 V420 H0 Z" fill="#332C6B" />
		<path
			v-for="tree in TREES"
			:key="tree[0]"
			d="M0 -90 L24 -42 H13 L32 0 H-32 L-13 -42 H-24 Z"
			fill="#1D3B4F"
			:transform="`translate(${tree[0]} ${tree[1]}) scale(${tree[2]})`"
		/>

		<!-- 城堡 -->
		<g>
			<rect fill="#8E7CC3" height="120" width="140" x="595" y="215" />
			<rect fill="#A594D6" height="160" width="36" x="577" y="175" />
			<rect fill="#A594D6" height="160" width="36" x="717" y="175" />
			<rect fill="#B8A8E3" height="215" width="58" x="636" y="120" />
			<path d="M570 177 L595 125 L620 177 Z" fill="#E5484D" />
			<path d="M710 177 L735 125 L760 177 Z" fill="#E5484D" />
			<path d="M628 122 L665 52 L702 122 Z" fill="#E5484D" />
			<path d="M665 54 V30 L686 38 L665 46" fill="#FFD66B" stroke="#FFD66B" stroke-width="2" />
			<rect
				v-for="win in WINDOWS"
				:key="win.join()"
				class="window"
				height="24"
				rx="7"
				width="14"
				:x="win[0]"
				:y="win[1]"
			/>
			<path class="window" d="M649 335 V300 A16 16 0 0 1 681 300 V335 Z" />

			<!-- 時鐘：專注時從 11 點走到 12 點 -->
			<g transform="translate(665 158)">
				<circle fill="#FFF6E0" r="20" stroke="#FFD66B" stroke-width="3" />
				<line
					stroke="#1E1B4B"
					stroke-linecap="round"
					stroke-width="3.5"
					:transform="`rotate(${330 + 30 * position})`"
					y2="-9"
				/>
				<line
					stroke="#1E1B4B"
					stroke-linecap="round"
					stroke-width="2"
					:transform="`rotate(${360 * position})`"
					y2="-15"
				/>
			</g>
		</g>

		<!-- 草地與小路 -->
		<path d="M0 340 Q200 300 420 335 T800 322 V420 H0 Z" fill="#285943" />
		<path :d="ROAD_PATH" fill="none" stroke="#C9A97A" stroke-linecap="round" stroke-width="24" />
		<path
			:d="ROAD_PATH"
			fill="none"
			stroke="#E8CFA0"
			stroke-dasharray="4 16"
			stroke-linecap="round"
			stroke-width="4"
		/>

		<!-- 彩蛋：仙女飛過夜空，灑下星塵 -->
		<g v-if="flying" class="magic">
			<g v-for="n in 18" :key="n" :transform="`translate(${n * 42} ${200 - n * 6})`">
				<path
					class="dust"
					d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
					fill="#FFD66B"
					:style="{ animationDelay: `${n * 0.14}s` }"
				/>
			</g>
			<g class="flyer">
				<g transform="scale(1.8)">
					<use href="#fairy-body" />
					<use href="#fairy-awake" />
				</g>
			</g>
		</g>

		<!-- 完成時的煙火 -->
		<g v-if="celebrate">
			<g
				v-for="(fire, idx) in FIREWORKS"
				:key="idx"
				:transform="`translate(${fire.x} ${fire.y}) scale(${fire.size})`"
			>
				<g class="firework" :style="{ animationDelay: `${idx * 0.35}s` }">
					<g v-for="n in 12" :key="n" :transform="`rotate(${n * 30})`">
						<line :stroke="fire.color" stroke-linecap="round" stroke-width="3" y1="-22" y2="-42" />
						<circle cy="-52" :fill="fire.color" r="3" />
					</g>
				</g>
			</g>
		</g>

		<!-- 番茄（馬車）與仙女，key 改變時重新建立，避免倒退滑回起點 -->
		<g :key="scene === 'break'" class="traveler" :style="{ transform: travelerTransform }">
			<g class="bounce">
				<template v-if="scene !== 'idle'">
					<path d="M-34 -14 Q0 4 34 -14" fill="none" stroke="#FFD66B" stroke-width="4" />
				</template>
				<ellipse cy="-42" fill="#E5484D" rx="38" ry="31" />
				<ellipse cx="-14" cy="-55" fill="#FF8A80" opacity="0.6" rx="10" ry="6" />
				<path
					d="M0 -68 L-20 -76 L-8 -65 L-14 -54 L0 -63 L14 -54 L8 -65 L20 -76 Z"
					fill="#5DAE5B"
				/>
				<path d="M0 -68 Q2 -80 10 -84" fill="none" stroke="#5DAE5B" stroke-linecap="round" stroke-width="4" />

				<!-- 還沒施魔法的番茄有臉 -->
				<g v-if="scene === 'idle'" fill="#4A1518">
					<circle cx="-11" cy="-40" r="3" />
					<circle cx="11" cy="-40" r="3" />
					<path d="M-6 -33 Q0 -27 6 -33" fill="none" stroke="#4A1518" stroke-linecap="round" stroke-width="2.5" />
				</g>
				<rect
					v-else
					fill="#FFF1B8"
					height="24"
					rx="9"
					stroke="#FFD66B"
					stroke-width="3"
					width="26"
					x="-13"
					y="-52"
				/>
			</g>

			<template v-if="scene !== 'idle'">
				<g v-for="x in [-24, 24]" :key="x" :transform="`translate(${x} -10)`">
					<g class="wheel">
						<circle fill="#3A2A1A" r="11" stroke="#FFD66B" stroke-width="3" />
						<path d="M-10 0 H10 M0 -10 V10" stroke="#FFD66B" stroke-width="2" />
					</g>
				</g>
			</template>

			<!-- 仙女 -->
			<g transform="translate(-62 -72)">
				<g class="fairy">
					<use href="#fairy-body" />
					<g v-if="scene === 'pause'">
						<path d="M1 -8 H5" stroke="#4A1518" stroke-width="1.5" />
						<text class="zzz" fill="#FFF6E0" font-size="18" x="10" y="-20">Zzz</text>
					</g>
					<use v-else href="#fairy-awake" />
				</g>
			</g>
		</g>
	</svg>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
	// 畫面狀態：idle 尚未開始、focus 專注、pause 暫停、break 休息
	scene: {
		type: String,
		default: 'idle',
	},
	// 是否放煙火
	celebrate: {
		type: Boolean,
		default: false,
	},
	// 專注進度 0 ~ 1
	progress: {
		type: Number,
		default: 0,
	},
})

// 星星 [x, y, 半徑]
const STARS = [
	[40, 40, 2],
	[215, 55, 1.6],
	[260, 130, 2],
	[320, 45, 2.4],
	[385, 105, 1.6],
	[440, 40, 2],
	[500, 125, 2.2],
	[545, 60, 1.6],
	[60, 175, 1.8],
	[190, 180, 1.6],
	[745, 50, 2.2],
	[775, 120, 1.6],
]
// 樹 [x, y, 縮放]
const TREES = [
	[30, 338, 1.1],
	[80, 328, 0.8],
	[245, 320, 0.9],
	[290, 324, 1.15],
	[430, 332, 0.8],
	[475, 332, 1],
	[780, 328, 0.9],
]
// 窗戶 [x, y]
const WINDOWS = [
	[588, 200],
	[728, 200],
	[615, 245],
	[701, 245],
	[588, 260],
	[728, 260],
	[658, 205],
]
// 煙火
const FIREWORKS = [
	{ x: 510, y: 100, size: 1, color: '#FFD66B' },
	{ x: 330, y: 130, size: 0.8, color: '#FF8A80' },
	{ x: 750, y: 75, size: 0.7, color: '#9AD0F5' },
	{ x: 420, y: 70, size: 0.7, color: '#FFF6E0' },
	{ x: 235, y: 90, size: 0.9, color: '#C3A6FF' },
]
// 小路的貝茲曲線：起點、控制點 1、控制點 2、終點（城門）
const ROAD = [
	[110, 385],
	[280, 325],
	[430, 425],
	[665, 340],
]
const ROAD_PATH = `M${ROAD[0]} C${ROAD[1]} ${ROAD[2]} ${ROAD[3]}`

const LABELS = {
	idle: '夜晚的森林裡，仙女正準備對番茄施魔法',
	focus: '番茄馬車正駛向城堡',
	pause: '馬車停下來，仙女打瞌睡了',
	break: '馬車抵達城堡，舞會開始了',
}
const label = computed(() => LABELS[props.scene])

// 仙女是否正在飛
const flying = ref(false)
// 月亮連點次數，超過 1 秒沒點就重新計算
let moonClicks = 0
let moonTimer

const onMoonClick = () => {
	if (flying.value) return

	clearTimeout(moonTimer)
	moonClicks++

	if (moonClicks < 5) {
		moonTimer = setTimeout(() => {
			moonClicks = 0
		}, 1000)
		return
	}

	moonClicks = 0
	flying.value = true
	setTimeout(() => {
		flying.value = false
	}, 4500)
}

// 休息時馬車停在城堡
const position = computed(() => {
	if (props.scene === 'break') return 1
	return Math.min(1, Math.max(0, props.progress))
})

// 依進度計算馬車在小路上的位置，越靠近城堡越小
const travelerTransform = computed(() => {
	const t = position.value
	const [x, y] = [0, 1].map(
		(axis) =>
			(1 - t) ** 3 * ROAD[0][axis] +
			3 * (1 - t) ** 2 * t * ROAD[1][axis] +
			3 * (1 - t) * t ** 2 * ROAD[2][axis] +
			t ** 3 * ROAD[3][axis],
	)
	return `translate(${x}px, ${y}px) scale(${1.1 - 0.5 * t})`
})
</script>

<style scoped>
.scene {
	display: block;
	width: 100%;
	height: auto;
	border: 3px solid #ffd66b;
	border-radius: 24px;
	box-shadow: 0 8px 32px rgb(0 0 0 / 40%);
}

.sky-ball {
	opacity: 0;
	transition: opacity 1.5s;
}

.break .sky-ball {
	opacity: 1;
}

.star {
	fill: #fff6e0;
	animation: twinkle 3s ease-in-out infinite;
}

.moon {
	cursor: pointer;
	/* 避免手機連點時放大畫面 */
	touch-action: manipulation;
	-webkit-tap-highlight-color: transparent;
}

.magic {
	pointer-events: none;
}

.flyer {
	transform: translate(400px, 130px);
	animation: fly 3s linear both;
}

.dust {
	animation: dust 1.6s ease-in both;
}

@keyframes fly {
	from {
		transform: translate(-60px, 195px);
	}

	to {
		transform: translate(870px, 65px);
	}
}

@keyframes dust {
	from {
		opacity: 0;
		transform: scale(0.3);
	}

	25% {
		opacity: 1;
		transform: scale(1.2);
	}

	to {
		opacity: 0;
		transform: translateY(90px) rotate(120deg) scale(0.6);
	}
}

.window {
	fill: #4c3f91;
	transition: fill 1.5s;
}

.break .window {
	fill: #ffe08a;
}

/* 倒數每秒更新一次，用 1 秒的線性過渡讓馬車平順前進 */
.focus .traveler {
	transition: transform 1s linear;
}

.focus .wheel {
	animation: spin 2s linear infinite;
}

.focus .bounce {
	animation: bounce 0.6s ease-in-out infinite alternate;
}

.fairy {
	animation: float 2s ease-in-out infinite alternate;
}

.pause .fairy {
	animation-duration: 4s;
}

.firework {
	animation: explode 1.6s ease-out infinite both;
}

@keyframes explode {
	from {
		opacity: 0;
		transform: scale(0);
	}

	20%,
	65% {
		opacity: 1;
	}

	to {
		opacity: 0;
		transform: scale(1.3);
	}
}

@keyframes twinkle {
	50% {
		opacity: 0.25;
	}
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}

@keyframes bounce {
	to {
		transform: translateY(-2px);
	}
}

@keyframes float {
	to {
		transform: translateY(-8px);
	}
}

/* 尊重使用者「減少動態效果」的系統設定 */
@media (prefers-reduced-motion: reduce) {
	.scene *,
	.focus .traveler {
		animation: none !important;
		transition: none !important;
	}
}
</style>
