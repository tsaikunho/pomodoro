<template>
	<svg :aria-label="label" class="scene" :class="scene" role="img" viewBox="0 0 800 420">
		<defs>
			<!-- 白天天空 -->
			<linearGradient id="sky-night" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#79C9F5" />
				<stop offset="1" stop-color="#D9F3FF" />
			</linearGradient>

			<!-- 休息時的暖色天空 -->
			<linearGradient id="sky-ball" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#FFDCA8" />
				<stop offset="1" stop-color="#FFF1D6" />
			</linearGradient>

			<!-- 草地漸層 -->
			<linearGradient id="garden-grass" x1="0" x2="0" y1="0" y2="1">
				<stop offset="0" stop-color="#A8D98D" />
				<stop offset="1" stop-color="#65A96B" />
			</linearGradient>

			<!-- 仙女身體 -->
			<g id="fairy-body">
				<ellipse cx="-11" cy="0" rx="12" ry="7" fill="#FFFFFF" opacity="0.8" transform="rotate(30)" />
				<ellipse cx="-11" cy="6" rx="10" ry="5" fill="#FFFFFF" opacity="0.7" transform="rotate(-20)" />
				<path d="M0 -4 L-10 22 H10 Z" fill="#F5A6CB" />
				<circle cy="-10" r="8" fill="#FFE0C7" />
				<path d="M-9 -9 A9 9 0 0 1 9 -9 Q0 -16 -9 -9 Z" fill="#F2C14E" />
			</g>

			<!-- 仙女醒著時的眼睛和魔杖 -->
			<g id="fairy-awake">
				<circle cx="4" cy="-9" r="1.4" fill="#4A1518" />
				<path d="M4 4 L20 -6" stroke="#FFF6E0" stroke-width="2" />
				<path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#FFD66B" transform="translate(22 -8)" />
			</g>

			<!-- 花朵 -->
			<g id="pink-flower">
				<g fill="#FFB7C5">
					<ellipse cy="-10" rx="6" ry="9" />
					<ellipse cy="-10" rx="6" ry="9" transform="rotate(72)" />
					<ellipse cy="-10" rx="6" ry="9" transform="rotate(144)" />
					<ellipse cy="-10" rx="6" ry="9" transform="rotate(216)" />
					<ellipse cy="-10" rx="6" ry="9" transform="rotate(288)" />
				</g>
				<circle r="5" fill="#FFD65C" />
			</g>

			<g id="yellow-flower">
				<g fill="#FFF1A8">
					<ellipse cy="-9" rx="5" ry="8" />
					<ellipse cy="-9" rx="5" ry="8" transform="rotate(72)" />
					<ellipse cy="-9" rx="5" ry="8" transform="rotate(144)" />
					<ellipse cy="-9" rx="5" ry="8" transform="rotate(216)" />
					<ellipse cy="-9" rx="5" ry="8" transform="rotate(288)" />
				</g>
				<circle r="4" fill="#F5A64A" />
			</g>
		</defs>

		<!-- ================================= -->
		<!-- 1. 天空 -->
		<!-- ================================= -->

		<rect width="800" height="420" fill="url(#sky-night)" />
		<rect class="sky-ball" width="800" height="420" fill="url(#sky-ball)" />

		<!-- 太陽 -->
		<g class="sun">
			<circle cx="680" cy="78" r="43" fill="#FFE27A" opacity="0.25" />
			<circle cx="680" cy="78" r="30" fill="#FFD65C" />

			<path
				d="
          M680 32 V22
          M680 134 V124
          M634 78 H624
          M736 78 H726
          M648 46 L641 39
          M712 110 L719 117
          M712 46 L719 39
          M648 110 L641 117
        "
				stroke="#FFD65C"
				stroke-width="5"
				stroke-linecap="round"
			/>

			<circle cx="670" cy="76" r="2.5" fill="#A66B32" />
			<circle cx="690" cy="76" r="2.5" fill="#A66B32" />

			<path d="M671 87 Q680 96 689 87" fill="none" stroke="#A66B32" stroke-width="2.5" stroke-linecap="round" />
		</g>

		<!-- 白雲 -->
		<g class="cloud">
			<path
				d="
          M95 115
          Q75 115 75 95
          Q75 75 97 75
          Q105 43 137 55
          Q155 30 180 52
          Q204 53 204 78
          Q228 78 228 98
          Q228 115 208 115 Z
        "
				fill="#FFFFFF"
				opacity="0.9"
			/>
		</g>

		<g class="cloud cloud-two">
			<path
				d="
          M300 155
          Q280 155 280 138
          Q280 120 300 120
          Q308 95 333 105
          Q350 85 370 108
          Q390 108 390 130
          Q410 130 410 145
          Q410 155 395 155 Z
        "
				fill="#FFFFFF"
				opacity="0.85"
			/>
		</g>

		<!-- ================================= -->
		<!-- 2. 星星保留作為彩蛋 -->
		<!-- ================================= -->

		<circle
			v-for="(star, idx) in STARS"
			:key="idx"
			class="star"
			:cx="star[0]"
			:cy="star[1]"
			:r="star[2]"
			:style="{ animationDelay: `${idx * -0.7}s` }"
		/>

		<!-- 花園魔法入口：連點五下可召喚仙女 -->
		<g class="moon" @click="onMoonClick">
			<circle cx="130" cy="85" r="24" fill="#FFF1A8" opacity="0.18" />
			<use href="#pink-flower" transform="translate(130 85) scale(1.3)" />
		</g>

		<!-- ================================= -->
		<!-- 3. 遠山與森林 -->
		<!-- ================================= -->

		<path d="M0 300 Q140 210 300 285 T560 270 T800 260 V420 H0 Z" fill="#A6D98B" />

		<!-- 遠方樹木 -->
		<path
			v-for="tree in TREES"
			:key="tree[0]"
			d="M0 -90 L24 -42 H13 L32 0 H-32 L-13 -42 H-24 Z"
			fill="#397C50"
			:transform="`translate(${tree[0]} ${tree[1]}) scale(${tree[2]})`"
		/>

		<!-- 森林裡的小樹冠 -->
		<g class="forest">
			<circle cx="160" cy="286" r="24" fill="#72B96B" />
			<circle cx="180" cy="276" r="28" fill="#86C77A" />
			<circle cx="200" cy="291" r="23" fill="#65A96B" />

			<circle cx="500" cy="275" r="27" fill="#78BC70" />
			<circle cx="520" cy="263" r="31" fill="#91CE80" />
			<circle cx="545" cy="280" r="25" fill="#65A96B" />
		</g>

		<!-- ================================= -->
		<!-- 4. 童話城堡 -->
		<!-- ================================= -->

		<g class="castle">
			<!-- 城堡主體 -->
			<rect x="595" y="215" width="140" height="120" fill="#E8A6B8" />

			<!-- 左右側塔 -->
			<rect x="577" y="175" width="36" height="160" fill="#F4C5D1" />

			<rect x="717" y="175" width="36" height="160" fill="#F4C5D1" />

			<!-- 中央塔樓 -->
			<rect x="636" y="120" width="58" height="215" fill="#FFE1E8" />

			<!-- 塔頂 -->
			<path d="M570 177 L595 125 L620 177 Z" fill="#A8D98D" />
			<path d="M710 177 L735 125 L760 177 Z" fill="#A8D98D" />
			<path d="M628 122 L665 52 L702 122 Z" fill="#A8D98D" />

			<!-- 旗幟 -->
			<path d="M665 54 V30 L686 38 L665 46" fill="#FFD66B" stroke="#FFD66B" stroke-width="2" />

			<!-- 窗戶 -->
			<rect
				v-for="win in WINDOWS"
				:key="win.join()"
				class="window"
				:x="win[0]"
				:y="win[1]"
				width="14"
				height="24"
				rx="7"
			/>

			<!-- 城堡大門 -->
			<path class="window" d="M649 335 V300 A16 16 0 0 1 681 300 V335 Z" />

			<!-- 城堡時鐘 -->
			<g transform="translate(665 158)">
				<circle r="20" fill="#FFF6E0" stroke="#FFD66B" stroke-width="3" />

				<line
					stroke="#477A4D"
					stroke-linecap="round"
					stroke-width="3.5"
					y2="-9"
					:transform="`rotate(${330 + 30 * position})`"
				/>

				<line
					stroke="#477A4D"
					stroke-linecap="round"
					stroke-width="2"
					y2="-15"
					:transform="`rotate(${360 * position})`"
				/>
			</g>
		</g>

		<!-- ================================= -->
		<!-- 5. 草地與花園 -->
		<!-- ================================= -->

		<path d="M0 340 Q200 300 420 335 T800 322 V420 H0 Z" fill="url(#garden-grass)" />

		<!-- 草地裝飾 -->
		<g fill="#D4F0A9" opacity="0.8">
			<ellipse cx="50" cy="355" rx="12" ry="4" transform="rotate(-25 50 355)" />
			<ellipse cx="310" cy="346" rx="12" ry="4" transform="rotate(25 310 346)" />
			<ellipse cx="560" cy="360" rx="12" ry="4" transform="rotate(-20 560 360)" />
			<ellipse cx="770" cy="350" rx="12" ry="4" transform="rotate(25 770 350)" />
		</g>

		<!-- 花朵 -->
		<g class="flowers">
			<g transform="translate(90 340)">
				<use href="#pink-flower" />
				<path d="M0 8 V45" stroke="#438C50" stroke-width="4" />
				<path d="M0 30 Q-15 20 -18 32 Q-9 37 0 30" fill="#438C50" />
			</g>

			<g transform="translate(220 365)">
				<use href="#yellow-flower" />
				<path d="M0 8 V32" stroke="#438C50" stroke-width="4" />
			</g>

			<g transform="translate(480 350)">
				<use href="#pink-flower" transform="scale(0.9)" />
				<path d="M0 8 V35" stroke="#438C50" stroke-width="4" />
			</g>

			<g transform="translate(740 365)">
				<use href="#yellow-flower" />
				<path d="M0 8 V30" stroke="#438C50" stroke-width="4" />
			</g>
		</g>

		<!-- 蘑菇 -->
		<g class="mushroom">
			<path d="M300 370 V385 Q315 392 330 385 V370 Z" fill="#FFF0D6" />
			<path d="M292 371 Q315 337 338 371 Z" fill="#F18B87" />
			<circle cx="307" cy="363" r="3" fill="#FFFFFF" />
			<circle cx="323" cy="359" r="3" fill="#FFFFFF" />
		</g>

		<g class="mushroom">
			<path d="M535 380 V394 Q547 400 559 394 V380 Z" fill="#FFF0D6" />
			<path d="M527 381 Q547 353 567 381 Z" fill="#C3A6FF" />
			<circle cx="540" cy="375" r="3" fill="#FFFFFF" />
			<circle cx="552" cy="370" r="3" fill="#FFFFFF" />
		</g>

		<!-- 小路 -->
		<path :d="ROAD_PATH" fill="none" stroke="#C9A97A" stroke-linecap="round" stroke-width="24" />

		<path :d="ROAD_PATH" fill="none" stroke="#F6E4BD" stroke-dasharray="4 16" stroke-linecap="round" stroke-width="4" />

		<!-- 🌷 專注成果：每完成一輪就盛開一朵花 -->
		<g class="garden-flowers">
			<g
				v-for="(flower, idx) in GARDEN_FLOWERS.slice(0, Math.min(completedCount, GARDEN_FLOWERS.length))"
				:key="idx"
				:transform="`translate(${flower.x} ${flower.y}) scale(${flower.scale})`"
			>
				<!-- 花莖 -->
				<path d="M0 0 Q-3 -15 0 -28" fill="none" stroke="#438C50" stroke-width="3" stroke-linecap="round" />

				<!-- 葉子 -->
				<path d="M0 -12 Q-16 -24 -18 -12 Q-9 -7 0 -12" fill="#65A96B" />

				<!-- 花瓣，外層負責位置、內層負責動畫，避免動畫的 transform 蓋掉位置 -->
				<g transform="translate(0 -30)">
					<g class="flower-bloom" :style="{ animationDelay: `${idx * 0.08}s` }">
						<g v-for="petal in 5" :key="petal" :transform="`rotate(${petal * 72})`">
							<ellipse cy="-9" rx="5.5" ry="9" :fill="flower.color" />
						</g>

						<!-- 花心 -->
						<circle r="5" fill="#FFD65C" />
					</g>
				</g>
			</g>
		</g>

		<!-- ================================= -->
		<!-- 6. 蝴蝶 -->
		<!-- ================================= -->

		<g class="butterfly butterfly-one">
			<g transform="translate(350 220)">
				<ellipse cx="-8" cy="-5" rx="8" ry="11" fill="#FFB7C5" />
				<ellipse cx="8" cy="-5" rx="8" ry="11" fill="#FFE49A" />
				<ellipse cx="-6" cy="7" rx="6" ry="8" fill="#B9A6F5" />
				<ellipse cx="6" cy="7" rx="6" ry="8" fill="#FFB7C5" />
				<path d="M0 -5 V10" stroke="#6B5543" stroke-width="2" />
			</g>
		</g>

		<g class="butterfly butterfly-two">
			<g transform="translate(450 175) scale(0.8)">
				<ellipse cx="-8" cy="-5" rx="8" ry="11" fill="#A9D8F5" />
				<ellipse cx="8" cy="-5" rx="8" ry="11" fill="#FFE49A" />
				<ellipse cx="-6" cy="7" rx="6" ry="8" fill="#FFB7C5" />
				<ellipse cx="6" cy="7" rx="6" ry="8" fill="#A9D8F5" />
				<path d="M0 -5 V10" stroke="#6B5543" stroke-width="2" />
			</g>
		</g>

		<!-- ================================= -->
		<!-- 7. 仙女飛行與魔法星塵 -->
		<!-- ================================= -->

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

		<!-- ================================= -->
		<!-- 8. 完成時煙火 -->
		<!-- ================================= -->

		<g v-if="celebrate">
			<g v-for="(fire, idx) in FIREWORKS" :key="idx" :transform="`translate(${fire.x} ${fire.y}) scale(${fire.size})`">
				<g class="firework" :style="{ animationDelay: `${idx * 0.35}s` }">
					<g v-for="n in 12" :key="n" :transform="`rotate(${n * 30})`">
						<line :stroke="fire.color" stroke-linecap="round" stroke-width="3" y1="-22" y2="-42" />
						<circle cy="-52" :fill="fire.color" r="3" />
					</g>
				</g>
			</g>
		</g>

		<!-- ================================= -->
		<!-- 9. 番茄馬車與仙女 -->
		<!-- ================================= -->

		<g :key="scene === 'break'" class="traveler" :style="{ transform: travelerTransform }">
			<g class="bounce">
				<!-- 馬車裝飾 -->
				<template v-if="scene !== 'idle'">
					<path d="M-34 -14 Q0 4 34 -14" fill="none" stroke="#FFD66B" stroke-width="4" />
				</template>

				<!-- 番茄身體 -->
				<ellipse cy="-42" rx="38" ry="31" fill="#E5484D" />

				<ellipse cx="-14" cy="-55" rx="10" ry="6" fill="#FF8A80" opacity="0.6" />

				<!-- 番茄葉子 -->
				<path d="M0 -68 L-20 -76 L-8 -65 L-14 -54 L0 -63 L14 -54 L8 -65 L20 -76 Z" fill="#5DAE5B" />

				<path d="M0 -68 Q2 -80 10 -84" fill="none" stroke="#5DAE5B" stroke-linecap="round" stroke-width="4" />

				<!-- 尚未開始時番茄有臉 -->
				<g v-if="scene === 'idle'" fill="#4A1518">
					<circle cx="-11" cy="-40" r="3" />
					<circle cx="11" cy="-40" r="3" />
					<path d="M-6 -33 Q0 -27 6 -33" fill="none" stroke="#4A1518" stroke-linecap="round" stroke-width="2.5" />
				</g>

				<!-- 已開始時顯示魔法牌 -->
				<rect v-else x="-13" y="-52" width="26" height="24" rx="9" fill="#FFF1B8" stroke="#FFD66B" stroke-width="3" />
			</g>

			<!-- 車輪 -->
			<template v-if="scene !== 'idle'">
				<g v-for="x in [-24, 24]" :key="x" :transform="`translate(${x} -10)`">
					<g class="wheel">
						<circle r="11" fill="#3A2A1A" stroke="#FFD66B" stroke-width="3" />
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
						<text class="zzz" x="10" y="-20" fill="#FFF6E0" font-size="18">Zzz</text>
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
	// 畫面狀態：idle、focus、pause、break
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

	completedCount: {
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

// 樹木 [x, y, 縮放]
const TREES = [
	[30, 338, 1.1],
	[80, 328, 0.8],
	[245, 320, 0.9],
	[290, 324, 1.15],
	[430, 332, 0.8],
	[475, 332, 1],
	[780, 328, 0.9],
]

// 城堡窗戶 [x, y]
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

// 🌷 花園花朵資料
// 每一朵花都有自己的位置、顏色和大小
const GARDEN_FLOWERS = [
	{ x: 35, y: 395, color: '#FFB7C5', scale: 0.9 },
	{ x: 75, y: 390, color: '#FFF1A8', scale: 0.8 },
	{ x: 175, y: 400, color: '#C3A6FF', scale: 1 },
	{ x: 245, y: 390, color: '#FFB7C5', scale: 0.9 },
	{ x: 330, y: 400, color: '#A9D8F5', scale: 0.8 },
	{ x: 475, y: 400, color: '#FFF1A8', scale: 1 },
	{ x: 555, y: 395, color: '#FFB7C5', scale: 0.9 },
	{ x: 620, y: 400, color: '#C3A6FF', scale: 0.8 },
	{ x: 730, y: 395, color: '#FFF1A8', scale: 1 },
	{ x: 770, y: 400, color: '#FFB7C5', scale: 0.8 },
	{ x: 125, y: 402, color: '#A9D8F5', scale: 0.9 },
	{ x: 680, y: 402, color: '#C3A6FF', scale: 0.9 },
]

// 小路的貝茲曲線
const ROAD = [
	[110, 385],
	[280, 325],
	[430, 425],
	[665, 340],
]

const ROAD_PATH = `M${ROAD[0]} C${ROAD[1]} ${ROAD[2]} ${ROAD[3]}`

// 場景文字
const LABELS = {
	idle: '陽光照耀著童話花園，仙女正準備對番茄施魔法',
	focus: '番茄馬車正駛向童話城堡',
	pause: '馬車停下來，仙女正在休息',
	break: '馬車抵達城堡，花園舞會開始了',
}

const label = computed(() => LABELS[props.scene] || LABELS.idle)

// 仙女是否正在飛
const flying = ref(false)

// 花朵連點次數，超過 1 秒沒點就重新計算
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

// 依進度計算馬車在小路上的位置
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
/* =================================
   場景外觀
================================= */

.scene {
	display: block;
	width: 100%;
	height: auto;
	border: 3px solid #b9dfa7;
	border-radius: 24px;
	box-shadow: 0 8px 32px rgb(76 125 76 / 18%);
	overflow: hidden;
}

/* =================================
   天空與太陽
================================= */

.sky-ball {
	opacity: 0;
	transition: opacity 1.5s;
}

.break .sky-ball {
	opacity: 1;
}

.sun {
	transform-origin: 680px 78px;
	animation: sun-glow 4s ease-in-out infinite;
}

@keyframes sun-glow {
	50% {
		transform: scale(1.06);
	}
}

/* =================================
   白雲
================================= */

.cloud {
	animation: cloud-float 12s ease-in-out infinite alternate;
}

.cloud-two {
	animation-duration: 16s;
	animation-delay: -5s;
}

@keyframes cloud-float {
	from {
		transform: translateX(-8px);
	}

	to {
		transform: translateX(12px);
	}
}

/* =================================
   星星與花朵彩蛋
================================= */

.star {
	fill: #fff6e0;
	animation: twinkle 3s ease-in-out infinite;
}

.moon {
	cursor: pointer;
	touch-action: manipulation;
	-webkit-tap-highlight-color: transparent;
}

/* =================================
   森林與城堡
================================= */

.forest {
	opacity: 0.95;
}

.castle {
	transform-origin: 665px 335px;
}

/* 城堡窗戶 */
.window {
	fill: #a8c9a0;
	transition: fill 1.5s;
}

.break .window {
	fill: #ffe08a;
}

/* =================================
   花朵與蘑菇
================================= */

.flowers {
	transform-origin: center bottom;
	animation: flower-sway 3s ease-in-out infinite alternate;
}

@keyframes flower-sway {
	from {
		transform: rotate(-1deg);
	}

	to {
		transform: rotate(1deg);
	}
}

.mushroom {
	transform-origin: center bottom;
	animation: mushroom-sway 4s ease-in-out infinite alternate;
}

@keyframes mushroom-sway {
	from {
		transform: rotate(-2deg);
	}

	to {
		transform: rotate(2deg);
	}
}

/* =================================
   蝴蝶
================================= */

.butterfly {
	pointer-events: none;
	transform-box: fill-box;
	transform-origin: center;
}

.butterfly-one {
	animation: butterfly-fly 7s ease-in-out infinite alternate;
}

.butterfly-two {
	animation: butterfly-fly-two 9s ease-in-out infinite alternate;
}

@keyframes butterfly-fly {
	from {
		transform: translate(0, 0) rotate(-8deg);
	}

	50% {
		transform: translate(25px, -25px) rotate(8deg);
	}

	to {
		transform: translate(50px, 5px) rotate(-5deg);
	}
}

@keyframes butterfly-fly-two {
	from {
		transform: translate(0, 0);
	}

	to {
		transform: translate(-30px, 30px);
	}
}

/* =================================
   仙女魔法
================================= */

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

/* =================================
   番茄馬車
================================= */

/* 倒數每秒更新一次，馬車平順前進 */
.focus .traveler {
	transition: transform 1s linear;
}

.focus .wheel {
	animation: spin 2s linear infinite;
}

.focus .bounce {
	animation: bounce 0.6s ease-in-out infinite alternate;
}

/* 仙女 */
.fairy {
	animation: float 2s ease-in-out infinite alternate;
}

.pause .fairy {
	animation-duration: 4s;
}

/* =================================
   完成煙火
================================= */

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

/* =================================
   共用動畫
================================= */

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

/* =================================
   尊重使用者減少動態效果設定
================================= */

@media (prefers-reduced-motion: reduce) {
	.scene *,
	.focus .traveler {
		animation: none !important;
		transition: none !important;
	}
}

/* 花園花朵 */
.garden-flowers {
	pointer-events: none;
}

.flower-bloom {
	transform-box: fill-box;
	transform-origin: center;
	animation: flower-bloom-in 0.8s cubic-bezier(0.2, 1.5, 0.5, 1) both;
}

@keyframes flower-bloom-in {
	from {
		opacity: 0;
		transform: scale(0.1);
	}

	to {
		opacity: 1;
		transform: scale(1);
	}
}
</style>
