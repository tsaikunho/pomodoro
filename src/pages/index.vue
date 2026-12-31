<template>
	<div class="focus-page">
		<garden-scene />

		<div class="focus-layout">
			<header class="hero">
				<v-icon class="crown" color="#F2B632" icon="mdi-crown" size="36" />
				<h1>童話花園番茄鐘</h1>
				<p>讓專注像搭上摩天輪，一圈一圈慢慢完成夢想</p>
			</header>

			<today-tasks class="task-area" />

			<ferris-wheel class="wheel-area" :progress="progress">
				<time-card :caption="caption" :hurry="isHurry" :time="time.timeText" />
			</ferris-wheel>

			<aside class="count-area">
				<section class="garden-card count">
					<v-icon color="#F2B632" icon="mdi-star-circle" size="34" />
					<h2>今日完成</h2>
					<p><strong>{{ list.todayCount }}</strong> 輪</p>
				</section>
				<div class="bloom"><v-icon color="#F0789A" icon="mdi-flower" /> {{ bloomText }}</div>
			</aside>

			<div class="controls">
				<v-btn
					class="pill pill-primary"
					:disabled="isStartDisabled"
					prepend-icon="mdi-play"
					rounded="pill"
					@click="onStartClick"
				>
					{{ isResumable ? '繼續專注' : '開始專注' }}
				</v-btn>
				<v-btn
					class="pill pill-yellow"
					:disabled="timer.status !== STATUS.COUNTING"
					prepend-icon="mdi-pause"
					rounded="pill"
					@click="timer.pause"
				>
					暫停
				</v-btn>
				<v-btn class="pill" prepend-icon="mdi-refresh" rounded="pill" @click="timer.reset">重設</v-btn>
			</div>

			<div class="skip">
				<v-btn
					v-if="list.currentItem && !time.isBreakTime"
					prepend-icon="mdi-skip-next"
					rounded="pill"
					size="small"
					variant="tonal"
					@click="timer.skip"
				>
					跳過這一項
				</v-btn>
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed } from 'vue'
import FerrisWheel from '@/components/FerrisWheel.vue'
import GardenScene from '@/components/GardenScene.vue'
import TimeCard from '@/components/TimeCard.vue'
import TodayTasks from '@/components/TodayTasks.vue'
import { useListStore } from '@/stores/list'
import { useTimeStore } from '@/stores/time'
import { STATUS, useTimerStore } from '@/stores/timer'

const list = useListStore()
const time = useTimeStore()
const timer = useTimerStore()

// 倒數進度 0 ~ 1
const progress = computed(() => 1 - time.timeLeft / time.totalTime)

// 專注的最後 10 秒，數字會跳動
const isHurry = computed(() => timer.status === STATUS.COUNTING && !time.isBreakTime && time.timeLeft <= 10)

// 目前事項做到一半
const isResumable = computed(
	() => !time.isBreakTime && timer.status !== STATUS.COUNTING && !!list.currentItem && time.timeLeft < time.TIME,
)

// 沒有任何事項可以專注
const isStartDisabled = computed(() => {
	if (!list.currentItem && list.items.length === 0) return true
	return timer.status === STATUS.COUNTING && !time.isBreakTime
})

const caption = computed(() => {
	if (timer.celebrating) return '太棒了，今天的任務都完成了！'
	if (time.isBreakTime) return '休息時間進行中'
	if (list.currentItem) return list.currentItem
	return '摩天輪轉一圈 = 一次專注'
})

const bloomText = computed(() => (list.todayCount > 0 ? '花園正在盛開中' : '花園等待第一朵花'))

const onStartClick = () => {
	if (time.isBreakTime) {
		timer.startFocus()
	} else {
		timer.start()
	}
}
</script>

<route lang="yaml">
meta:
  title: 專注模式
</route>

<style scoped>
.focus-page {
	position: relative;
	min-height: calc(100dvh - var(--v-layout-top) - var(--v-layout-bottom));
	overflow: hidden;
}

.focus-layout {
	position: relative;
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 0.7fr);
	grid-template-areas:
		'hero wheel count'
		'task wheel count'
		'controls controls controls'
		'skip skip skip';
	grid-template-rows: auto 1fr auto auto;
	column-gap: 20px;
	max-width: 1180px;
	margin: 0 auto;
	padding: 16px 24px 12px;
}

.hero {
	grid-area: hero;
	position: relative;
	z-index: 1;
	padding-top: 28px;
	text-align: center;
}

.crown {
	position: absolute;
	top: 0;
	right: 12%;
	transform: rotate(14deg);
}

h1 {
	color: #2f5b1d;
	font-size: clamp(2rem, 3.8vw, 3rem);
	line-height: 1.25;
	white-space: nowrap;
	-webkit-text-stroke: 6px #fffdf2;
	paint-order: stroke fill;
}

.hero p {
	display: inline-block;
	margin: 8px 0 14px;
	padding: 6px 16px;
	background: #fff1c9;
	border-radius: 8px;
	color: #7a5226;
	font-size: 0.95rem;
}

.task-area {
	grid-area: task;
	align-self: start;
	width: min(100%, 320px);
}

.wheel-area {
	grid-area: wheel;
	align-self: end;
	justify-self: center;
	/* 依視窗高度縮放，讓按鈕不用捲動就看得到 */
	max-width: min(520px, calc((100dvh - 250px) * 0.92));
	min-width: 300px;
}

.count-area {
	grid-area: count;
	align-self: end;
	margin-bottom: 16px;
	text-align: center;
}

.count {
	padding: 14px 12px;
}

.count h2 {
	font-size: 1.5rem;
}

.count p {
	margin: 0;
	font-size: 1.8rem;
}

.count strong {
	font-size: 4rem;
	line-height: 1.1;
}

.bloom {
	margin-top: 10px;
	padding: 10px;
	background: #eef8d8;
	border: 2px solid #fff;
	border-radius: 999px;
}

.controls {
	grid-area: controls;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 16px;
	padding-top: 10px;
}

.skip {
	grid-area: skip;
	min-height: 36px;
	padding-top: 6px;
	text-align: center;
}

@media (max-width: 959px) {
	.focus-layout {
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas: 'hero' 'wheel' 'controls' 'skip' 'count' 'task';
		grid-template-rows: none;
		justify-items: center;
		row-gap: 10px;
		padding: 12px 16px 170px;
	}

	.controls {
		flex-wrap: nowrap;
		gap: 8px;
	}

	.controls .v-btn.pill {
		padding: 0 14px;
		font-size: 1rem;
	}

	h1 {
		font-size: clamp(1.8rem, 8.5vw, 2.6rem);
	}

	.wheel-area {
		max-width: 440px;
		min-width: 0;
	}

	.count-area {
		width: min(100%, 320px);
	}
}
</style>
