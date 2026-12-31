<template>
	<v-container class="stats">
		<h1 class="text-center mb-4">統計</h1>

		<div class="totals">
			<div v-for="total in totals" :key="total.label" class="garden-card total">
				<strong>{{ total.value }}</strong>
				<span>{{ total.label }}</span>
			</div>
		</div>

		<section class="garden-card pa-4 mt-4">
			<h2>最近 7 天完成輪數</h2>
			<ol class="week">
				<li v-for="day in week" :key="day.label">
					<span class="value">{{ day.count }}</span>
					<span class="bar" :style="{ height: `${(day.count / weekMax) * 100}px` }"></span>
					<span>{{ day.label }}</span>
				</li>
			</ol>
		</section>

		<section class="garden-card pa-4 mt-4">
			<h2>花園寶物</h2>
			<div class="treasures">
				<div
					v-for="treasure in TREASURES"
					:key="treasure.count"
					class="treasure"
					:class="{ owned: list.completedCount >= treasure.count }"
				>
					<v-icon :icon="treasure.icon" size="34" />
					<span>{{ list.completedCount >= treasure.count ? treasure.name : `第 ${treasure.count} 輪解鎖` }}</span>
				</div>
			</div>
		</section>
	</v-container>
</template>

<script setup>
import { computed } from 'vue'
import { TREASURES } from '@/constants/treasures'
import { useListStore } from '@/stores/list'

const list = useListStore()

const totals = computed(() => [
	{ label: '今日完成輪數', value: list.todayCount },
	{ label: '累積完成輪數', value: list.completedCount },
	{ label: '已完成事項', value: list.finishedItems.length },
])

const week = computed(() =>
	Array.from({ length: 7 }, (_, i) => {
		const date = new Date()
		date.setDate(date.getDate() - (6 - i))
		return {
			label: `${date.getMonth() + 1}/${date.getDate()}`,
			count: list.dailyCount[date.toLocaleDateString('zh-TW')] ?? 0,
		}
	}),
)

const weekMax = computed(() => Math.max(1, ...week.value.map((day) => day.count)))
</script>

<route lang="yaml">
meta:
  title: 統計
</route>

<style scoped>
.stats {
	max-width: 720px;
}

.totals {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 12px;
}

.total {
	padding: 14px 8px;
	text-align: center;
}

.total strong {
	display: block;
	font-size: 2.4rem;
}

h2 {
	font-size: 1.2rem;
}

.week {
	display: grid;
	grid-template-columns: repeat(7, 1fr);
	align-items: end;
	margin-top: 12px;
	list-style: none;
}

.week li {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	font-size: 0.85rem;
}

.bar {
	width: 55%;
	min-height: 3px;
	background: #7cb955;
	border-radius: 6px 6px 0 0;
}

.treasures {
	display: flex;
	justify-content: space-around;
	margin-top: 12px;
}

.treasure {
	display: flex;
	flex-direction: column;
	align-items: center;
	color: #a6a995;
}

.treasure.owned {
	color: #c9871f;
}
</style>
