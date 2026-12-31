<!-- 雲朵造型的時間牌和下方緞帶 -->
<template>
	<div class="time-card" :class="{ hurry }">
		<div aria-live="off" class="time" role="timer">{{ time }}</div>
		<div class="ribbon">{{ caption }}</div>
	</div>
</template>

<script setup>
defineProps({
	time: { type: String, required: true },
	caption: { type: String, required: true },
	// 最後幾秒時數字跳動
	hurry: Boolean,
})
</script>

<style scoped>
.time-card {
	position: relative;
	padding: 6% 4% 4%;
	background: #fffaea;
	border: 4px solid #f6dfa0;
	border-radius: 46% / 58%;
	box-shadow: 0 6px 18px rgb(120 90 30 / 22%);
	text-align: center;
	container-type: inline-size;
}

.time {
	color: #2f5b1d;
	font-size: 29cqw;
	font-variant-numeric: tabular-nums;
	line-height: 1.15;
}

.hurry .time {
	animation: hurry 1s ease-in-out infinite;
}

.ribbon {
	margin: 2px -8% 0;
	padding: 4px 8px;
	background: #fdebb4;
	border-radius: 6px;
	color: #7a5226;
	font-size: max(11px, 6.4cqw);
}

@keyframes hurry {
	50% {
		transform: scale(1.08);
	}
}

@media (prefers-reduced-motion: reduce) {
	.hurry .time {
		animation: none;
	}
}
</style>
