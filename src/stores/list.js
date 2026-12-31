import { useNow } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

// 本地時區的日期字串，例如 2026/1/5
const toDateKey = (date) => date.toLocaleDateString('zh-TW')

export const useListStore = defineStore(
	'list',
	() => {
		// 未完成事項
		const items = ref([])
		// 累加用的 id
		const id = ref(1)
		// 目前事項
		const currentItem = ref('')
		// 已完成事項
		const finishedItems = ref([])
		// 真正倒數完成的番茄數，跳過的不算
		const completedCount = ref(0)
		// 每天完成的輪數 { 日期: 輪數 }
		const dailyCount = ref({})

		// 每分鐘更新一次，跨日時「今日」會歸零
		const now = useNow({ interval: 60_000 })
		const today = computed(() => toDateKey(now.value))
		const todayCount = computed(() => dailyCount.value[today.value] ?? 0)
		const todayFinishedItems = computed(() => finishedItems.value.filter((item) => item.date === today.value))

		const addItem = (text) => {
			items.value.push({
				id: id.value++,
				text,
			})
		}

		const editItem = (itemId, text) => {
			const idx = items.value.findIndex((item) => item.id === itemId)
			items.value[idx].text = text
		}

		const delItem = (itemId) => {
			const idx = items.value.findIndex((item) => item.id === itemId)
			items.value.splice(idx, 1)
		}

		const delFinishedItem = (itemId) => {
			const idx = finishedItems.value.findIndex((item) => item.id === itemId)
			finishedItems.value.splice(idx, 1)
		}

		// 取出第一個未完成，放入目前事項
		const startNextItem = () => {
			currentItem.value = items.value.shift().text
		}

		const finishCurrentItem = () => {
			finishedItems.value.push({
				id: id.value++,
				text: currentItem.value,
				date: toDateKey(new Date()),
			})
		}

		// 直接把未完成事項勾選為完成
		const completeItem = (itemId) => {
			const idx = items.value.findIndex((item) => item.id === itemId)
			const [item] = items.value.splice(idx, 1)
			finishedItems.value.push({ ...item, date: toDateKey(new Date()) })
		}

		// 取消勾選，放回未完成
		const restoreItem = (itemId) => {
			const idx = finishedItems.value.findIndex((item) => item.id === itemId)
			const [item] = finishedItems.value.splice(idx, 1)
			items.value.unshift({ id: item.id, text: item.text })
		}

		const addCompletedCount = () => {
			completedCount.value++
			const key = toDateKey(new Date())
			dailyCount.value[key] = (dailyCount.value[key] ?? 0) + 1
		}

		const clearCurrentItem = () => {
			currentItem.value = ''
		}

		return {
			items,
			id,
			currentItem,
			finishedItems,
			completedCount,
			dailyCount,
			todayCount,
			todayFinishedItems,
			addItem,
			editItem,
			delItem,
			delFinishedItem,
			startNextItem,
			finishCurrentItem,
			completeItem,
			restoreItem,
			addCompletedCount,
			clearCurrentItem,
		}
	},
	{
		persist: {
			key: 'pomodoro-list',
		},
	},
)
