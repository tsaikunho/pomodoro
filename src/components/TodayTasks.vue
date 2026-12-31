<!-- 今日任務清單 -->
<template>
	<section class="garden-card tasks">
		<h2><v-icon color="#D9822B" icon="mdi-clipboard-list" /> 今日任務</h2>

		<ul>
			<li v-for="item in list.todayFinishedItems" :key="item.id">
				<button aria-checked="true" role="checkbox" type="button" @click="list.restoreItem(item.id)">
					<v-icon color="primary" icon="mdi-checkbox-marked" />
					<span>{{ item.text }}</span>
				</button>
			</li>

			<li v-if="list.currentItem" class="current">
				<button aria-checked="false" disabled role="checkbox" type="button">
					<v-icon color="primary" icon="mdi-progress-clock" />
					<span>{{ list.currentItem }}</span>
				</button>
			</li>

			<li v-for="item in list.items" :key="item.id">
				<button aria-checked="false" role="checkbox" type="button" @click="list.completeItem(item.id)">
					<v-icon color="#7a8a6a" icon="mdi-checkbox-blank-outline" />
					<span>{{ item.text }}</span>
				</button>
			</li>
		</ul>

		<p v-if="isEmpty" class="hint">先新增任務，摩天輪才能出發</p>

		<v-btn block color="primary" prepend-icon="mdi-plus" rounded="pill" size="small" to="/list" variant="tonal">
			管理任務
		</v-btn>
	</section>
</template>

<script setup>
import { computed } from 'vue'
import { useListStore } from '@/stores/list'

const list = useListStore()

const isEmpty = computed(
	() => !list.currentItem && list.items.length === 0 && list.todayFinishedItems.length === 0,
)
</script>

<style scoped>
.tasks {
	padding: 16px 18px;
}

h2 {
	margin: 0 0 6px;
	font-size: 1.5rem;
	text-align: center;
}

ul {
	max-height: 210px;
	margin: 0 0 10px;
	padding: 0;
	overflow-y: auto;
	list-style: none;
}

li {
	border-bottom: 1px solid #efe4c4;
}

li button {
	display: flex;
	align-items: center;
	gap: 10px;
	width: 100%;
	padding: 8px 4px;
	background: transparent;
	border: 0;
	color: inherit;
	font-family: inherit;
	font-size: 1.05rem;
	text-align: left;
	overflow-wrap: anywhere;
}

li button:not(:disabled) {
	cursor: pointer;
}

.current {
	background: #eef6d8;
}

.hint {
	margin: 0 0 10px;
	font-size: 0.9rem;
	text-align: center;
}
</style>
