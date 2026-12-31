<template>
	<div class="rest-page">
		<garden-scene />

		<section class="rest-card">
			<h1><v-icon icon="mdi-leaf" size="20" /> 休息模式 <v-icon icon="mdi-leaf" size="20" /></h1>

			<tea-gazebo class="gazebo" />

			<div class="clock">
				<time-card :caption="caption" :time="timeText" />
			</div>

			<div class="controls">
				<v-btn
					v-if="isResting"
					block
					class="pill pill-primary"
					prepend-icon="mdi-pause"
					rounded="pill"
					@click="timer.pause"
				>
					暫停休息
				</v-btn>
				<v-btn v-else block class="pill pill-primary" prepend-icon="mdi-play" rounded="pill" @click="timer.startRest">
					{{ time.isBreakTime && timer.status === STATUS.PAUSE ? '繼續休息' : '開始休息' }}
				</v-btn>
				<v-btn block class="pill" prepend-icon="mdi-arrow-left" rounded="pill" @click="onBackClick">返回專注</v-btn>
			</div>
		</section>
	</div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import GardenScene from '@/components/GardenScene.vue'
import TeaGazebo from '@/components/TeaGazebo.vue'
import TimeCard from '@/components/TimeCard.vue'
import { useTimeStore } from '@/stores/time'
import { STATUS, useTimerStore } from '@/stores/timer'

const router = useRouter()
const time = useTimeStore()
const timer = useTimerStore()

const isResting = computed(() => time.isBreakTime && timer.status === STATUS.COUNTING)

// 還沒開始休息時顯示完整的休息時間
const timeText = computed(() => {
	if (time.isBreakTime) return time.timeText
	const m = String(Math.floor(time.TIME_BREAK / 60)).padStart(2, '0')
	const s = String(time.TIME_BREAK % 60).padStart(2, '0')
	return `${m}:${s}`
})

const caption = '在花園小憩，恢復活力'

const onBackClick = () => {
	timer.backToFocus()
	router.push('/')
}
</script>

<route lang="yaml">
meta:
  title: 休息模式
</route>

<style scoped>
.rest-page {
	position: relative;
	min-height: calc(100dvh - var(--v-layout-top) - var(--v-layout-bottom));
	padding: 14px 16px;
	overflow: hidden;
}

.rest-card {
	position: relative;
	/* 依視窗高度縮放，讓按鈕不用捲動就看得到 */
	max-width: clamp(320px, calc((100dvh - 390px) * 1.2), 500px);
	margin: 0 auto;
	padding: 12px 20px 20px;
	background: rgb(255 251 235 / 88%);
	border: 4px solid #fff;
	border-radius: 28px;
	box-shadow: 0 10px 30px rgb(76 110 50 / 22%);
}

h1 {
	width: fit-content;
	margin: 0 auto 6px;
	padding: 4px 24px;
	background: #fff6d8;
	border-radius: 999px;
	color: #2f5b1d;
	font-size: 1.4rem;
}

.clock {
	position: relative;
	width: 62%;
	margin: -20px auto 16px;
}

.controls {
	display: flex;
	flex-direction: column;
	gap: 12px;
	padding: 0 8%;
}
</style>
