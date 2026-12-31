<template>
	<v-container class="home">
		<v-row>
			<v-col cols="12">
				<fairy-scene
					:celebrate="celebrating"
					:progress="progress"
					:scene="scene"
					:completed-count="list.completedCount"
				></fairy-scene>
			</v-col>

			<v-col class="d-flex justify-center" :class="{ hurry: isHurry }" cols="12">
				<digit-number v-for="(text, idx) in timeLeftText" :key="idx" color="#477A4D" :data="text"></digit-number>
			</v-col>

			<v-col class="text-center" cols="12">
				<h1>{{ title }}</h1>
				<p class="story">{{ story }}</p>
				<v-btn v-if="isEmpty" class="mt-2" color="#477A4D" prepend-icon="mdi-plus" to="/list" variant="outlined">
					新增事項
				</v-btn>
			</v-col>

			<v-col class="controls" cols="12">
				<!--
          暫停按鈕停用條件
          1. 不是倒數中，因為只有倒數中才能暫停
        -->
				<v-btn
					aria-label="暫停"
					color="surface"
					:disabled="status !== STATUS.COUNTING"
					icon="mdi-pause"
					size="56"
					@click="onPauseClick"
				></v-btn>
				<!--
          開始按鈕停用條件
          1. 倒數中
          2. 沒有目前事項也沒有未完成事項
        -->
				<div class="start">
					<v-btn
						aria-label="開始"
						color="primary"
						:disabled="status === STATUS.COUNTING || isEmpty"
						icon="mdi-play"
						size="80"
						@click="onStartClick"
					></v-btn>
					<!-- 星光，key 改變時重新播放動畫 -->
					<div v-if="sparkleKey > 0" :key="sparkleKey" aria-hidden="true" class="sparkles">
						<span v-for="n in 8" :key="n" :style="{ '--angle': `${n * 45}deg` }">✦</span>
					</div>
				</div>
				<!--
          跳過按鈕停用條件
          1. 目前沒有事項，因為有事項才能跳過
        -->
				<v-btn
					aria-label="跳過"
					color="surface"
					:disabled="list.currentItem.length === 0"
					icon="mdi-skip-next"
					size="56"
					@click="finish"
				></v-btn>
			</v-col>

			<!-- 彩蛋：完成番茄收集寶物 -->
			<v-col class="text-center" cols="12">
				<div class="treasures">
					<div
						v-for="treasure in TREASURES"
						:key="treasure.count"
						class="treasure"
						:class="{ owned: list.completedCount >= treasure.count }"
					>
						<v-icon :icon="treasure.icon" size="28"></v-icon>
						<span>{{ list.completedCount >= treasure.count ? treasure.name : `第 ${treasure.count} 個` }}</span>
					</div>
				</div>
				<p class="story">
					🌷 花園已盛開 {{ Math.min(list.completedCount, 12) }} 朵花
					<span>・累積完成 {{ list.completedCount }} 輪專注</span>
				</p>
			</v-col>
		</v-row>
	</v-container>
</template>

<script setup>
import { useWebNotification } from '@vueuse/core'
import { computed, onUnmounted, ref } from 'vue'
import DigitNumber from '@/components/DigitNumber.vue'
import FairyScene from '@/components/FairyScene.vue'
import { TREASURES } from '@/constants/treasures'
import { useListStore } from '@/stores/list'
import { useSettingsStore } from '@/stores/settings'
import { useTimeStore } from '@/stores/time'

const list = useListStore()
const settings = useSettingsStore()
const time = useTimeStore()

// 倒數狀態碼
const STATUS = {
	STOP: 0,
	COUNTING: 1,
	PAUSE: 2,
}
// 目前倒數狀態
const status = ref(STATUS.STOP)
// 計時器
let timer

// 倒數時間文字
const timeLeftText = computed(() => {
	const m = Math.floor(time.timeLeft / 60)
		.toString()
		.padStart(2, '0')
	const s = (time.timeLeft % 60).toString().padStart(2, '0')
	return m + ':' + s
})

// 沒有目前事項也沒有未完成事項
const isEmpty = computed(() => list.currentItem.length === 0 && list.items.length === 0)

// 標題：目前事項 > 下一個事項 > 沒有事項
const title = computed(() => {
	if (list.currentItem) return list.currentItem
	if (list.items.length > 0) return '下一個：' + list.items[0].text
	return '沒有事項'
})

// 倒數進度 0 ~ 1
const progress = computed(() => 1 - time.timeLeft / time.totalTime)

// 專注的最後 10 秒，數字會跳動
const isHurry = computed(() => status.value === STATUS.COUNTING && !time.isBreakTime && time.timeLeft <= 10)

// 開始按鈕的星光，每按一次加 1
const sparkleKey = ref(0)

// 是否正在慶祝完成
const celebrating = ref(false)
let celebrateTimer

const celebrate = () => {
	celebrating.value = true
	celebrateTimer = setTimeout(stopCelebrate, 5000)
}

const stopCelebrate = () => {
	clearTimeout(celebrateTimer)
	celebrating.value = false
}

// 童話場景狀態
const scene = computed(() => {
	// 最後一個事項完成後沒有休息，慶祝時也停在城堡
	if (time.isBreakTime || celebrating.value) return 'break'
	if (status.value === STATUS.COUNTING) return 'focus'
	// 倒數到一半重新整理時，狀態是停止但目前事項還在，也算暫停
	if (list.currentItem) return 'pause'
	return 'idle'
})

const STORIES = {
	idle: '仙女準備好了，等你開始施展魔法',
	focus: '番茄馬車出發，要在午夜前抵達城堡',
	pause: '馬車停在路邊，仙女打起了瞌睡',
	break: '抵達城堡！舞會時間，好好休息一下',
}

const story = computed(() => {
	if (celebrating.value) {
		// 剛好達到數量時，顯示獲得的寶物
		const treasure = TREASURES.find((item) => item.count === list.completedCount)
		return treasure ? `獲得「${treasure.name}」！` : '午夜鐘聲響起，你準時抵達城堡了！'
	}
	if (isEmpty.value) return '先新增事項，仙女才能施展魔法'
	return STORIES[scene.value]
})

const { show } = useWebNotification({
	title: '事項完成',
	icon: new URL('@/assets/icon.png', import.meta.url).href,
})

// 點開始按鈕時
const onStartClick = () => {
	stopCelebrate()
	sparkleKey.value++
	startTimer()
}

// 開始倒數
const startTimer = () => {
	// 有兩種狀況
	// 1. 停止開始
	// 2. 暫停繼續
	// 停止開始的時候，要去把未完成的第一項變成目前事項
	// 如果是休息時間，就用休息當目前事項
	if (status.value === STATUS.STOP && list.currentItem === '') {
		if (time.isBreakTime) {
			list.startBreak()
		} else {
			list.startNextItem()
		}
	}

	status.value = STATUS.COUNTING

	// 計算結束時間
	// Date.now() 取得 1970/1/1 00:00 到目前的毫秒數
	// 結束時間 = 目前毫秒數 + 倒數剩餘毫秒數 = 目前毫秒數 + 剩餘秒數 * 1000
	const endTime = Date.now() + time.timeLeft * 1000

	timer = setInterval(() => {
		time.updateTimeLeft(endTime)
		if (time.timeLeft <= 0) {
			// 專注倒數走完才慶祝，跳過和休息結束不算
			const isFocusDone = !time.isBreakTime
			finish()
			if (isFocusDone) {
				list.addCompletedCount()
				celebrate()
			}
		}
	}, 250)
}

const finish = () => {
	clearInterval(timer)
	stopCelebrate()
	status.value = STATUS.STOP

	const audio = new Audio()
	audio.src = settings.selectedAlarm.file
	audio.play()

	show({ body: list.currentItem })

	// 休息不用放入已完成
	if (!time.isBreakTime) {
		list.finishCurrentItem()
	}
	list.clearCurrentItem()

	// 休息完一定要繼續事項
	// 工作完還有未完成才需要休息
	if (time.isBreakTime || list.items.length > 0) {
		time.toggleBreak()
	}
	time.resetTimeLeft()

	// 如果還有未完成事項，繼續倒數
	if (list.items.length > 0) {
		startTimer()
	}
}

const onPauseClick = () => {
	clearInterval(timer)
	status.value = STATUS.PAUSE
}
</script>

<route lang="yaml">
meta:
  title: 首頁
</route>

<style scoped>
/* 寬度也參考視窗高度，讓筆電不用捲動就能看到按鈕 */
.home {
	max-width: clamp(360px, 72vh, 760px);
}

h1 {
	margin: 0;
	font-size: clamp(1.4rem, 6vw, 2rem);
	line-height: 1.4;
}

.story {
	margin: 0;
	color: #729274;
	font-weight: 600;
}

.controls {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 20px;
}

.controls .v-btn {
	transition:
		transform 0.15s,
		box-shadow 0.2s,
		opacity 0.2s;
}

.controls .v-btn:active {
	transform: scale(0.9);
}

/* 只有滑鼠才有 hover，避免手機點完後卡在發光狀態 */
@media (hover: hover) {
	.controls .v-btn:hover {
		box-shadow: 0 0 18px rgb(255 214 107 / 60%);
		transform: translateY(-2px);
	}

	.controls .v-btn:active {
		transform: scale(0.9);
	}
}

.treasures {
	display: flex;
	justify-content: center;
	gap: 28px;
	margin-bottom: 8px;
}

.treasure {
	display: flex;
	flex-direction: column;
	align-items: center;
	min-width: 56px;
	color: #a6bba0;
	font-size: 14px;
	transition: color 0.5s;
}

.treasure.owned {
	color: #e5a83f;
	filter: drop-shadow(0 0 6px rgb(244 201 93 / 50%));
}
.start {
	position: relative;
}

.sparkles {
	position: absolute;
	inset: 0;
	pointer-events: none;
}

.sparkles span {
	position: absolute;
	top: calc(50% - 10px);
	left: calc(50% - 10px);
	width: 20px;
	color: #ffd66b;
	line-height: 20px;
	text-align: center;
	opacity: 0;
	animation: sparkle 0.8s ease-out;
}

.hurry {
	animation: hurry 1s ease-in-out infinite;
}

@keyframes sparkle {
	from {
		opacity: 1;
		transform: rotate(var(--angle)) translateY(-30px) scale(0.5);
	}

	to {
		opacity: 0;
		transform: rotate(var(--angle)) translateY(-72px) scale(1.3);
	}
}

@keyframes hurry {
	50% {
		transform: scale(1.06);
	}
}

@media (prefers-reduced-motion: reduce) {
	.hurry,
	.sparkles span {
		animation: none;
	}

	.controls .v-btn {
		transition: none;
	}
}

/* 停用的按鈕要比可以按的暗 */
.controls .v-btn--disabled {
	opacity: 0.35;
}

.controls .v-btn--disabled :deep(.v-btn__overlay) {
	opacity: 0;
}
</style>
