import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useTimeStore = defineStore(
	'time',
	() => {
		const TIME = Number(import.meta.env.VITE_TIME)
		const TIME_BREAK = Number(import.meta.env.VITE_TIME_BREAK)

		const timeLeft = ref(TIME)
		const isBreakTime = ref(false)
		// 進入休息前，專注還剩下的秒數
		const savedFocusLeft = ref(TIME)

		// 目前階段的總秒數，用來計算進度
		const totalTime = computed(() => (isBreakTime.value ? TIME_BREAK : TIME))

		// 倒數時間文字
		const timeText = computed(() => {
			const m = Math.floor(timeLeft.value / 60)
				.toString()
				.padStart(2, '0')
			const s = (timeLeft.value % 60).toString().padStart(2, '0')
			return m + ':' + s
		})

		// 用傳入的結束時間重新計算剩餘秒數
		const updateTimeLeft = (endTime) => {
			// 結束時間毫秒 - 目前毫秒 = 剩餘毫秒數
			// 剩餘毫秒數 / 1000 = 剩餘秒數 (有小數點)
			// 剩餘秒數 (有小數點) --> 無條件進位 (無小數點) --> 跟 0 比，取大的，避免變成負數
			timeLeft.value = Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
		}

		const resetTimeLeft = () => {
			timeLeft.value = totalTime.value
		}

		const startBreakPhase = () => {
			if (isBreakTime.value) return
			savedFocusLeft.value = timeLeft.value || TIME
			isBreakTime.value = true
			timeLeft.value = TIME_BREAK
		}

		const endBreakPhase = () => {
			if (!isBreakTime.value) return
			isBreakTime.value = false
			timeLeft.value = savedFocusLeft.value || TIME
		}

		return {
			TIME,
			TIME_BREAK,
			timeLeft,
			isBreakTime,
			savedFocusLeft,
			totalTime,
			timeText,
			updateTimeLeft,
			resetTimeLeft,
			startBreakPhase,
			endBreakPhase,
		}
	},
	{
		persist: {
			key: 'pomodoro-time',
		},
	},
)
