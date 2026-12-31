import { useWebNotification } from '@vueuse/core'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useListStore } from '@/stores/list'
import { useSettingsStore } from '@/stores/settings'
import { useTimeStore } from '@/stores/time'

// 倒數狀態碼
export const STATUS = {
	STOP: 0,
	COUNTING: 1,
	PAUSE: 2,
}

// 計時器放在 store，專注和休息兩個畫面共用，切換頁面也不會中斷
// 不做資料保存，重新整理後一律是停止狀態
export const useTimerStore = defineStore('timer', () => {
	const list = useListStore()
	const settings = useSettingsStore()
	const time = useTimeStore()

	const status = ref(STATUS.STOP)
	// 是否正在慶祝完成
	const celebrating = ref(false)
	let interval
	let celebrateTimer

	const { show } = useWebNotification({
		icon: new URL('@/assets/icon.png', import.meta.url).href,
	})

	const notify = (title, body) => {
		const audio = new Audio(settings.selectedAlarm.file)
		audio.play()
		// 上傳的歌曲可能很長，最多播 30 秒
		setTimeout(() => audio.pause(), 30_000)
		show({ title, body })
	}

	const stop = (nextStatus = STATUS.STOP) => {
		clearInterval(interval)
		clearTimeout(celebrateTimer)
		celebrating.value = false
		status.value = nextStatus
	}

	const start = () => {
		if (status.value === STATUS.COUNTING) return

		// 專注時沒有目前事項，就取出第一個未完成事項
		if (!time.isBreakTime && !list.currentItem) {
			if (list.items.length === 0) return
			list.startNextItem()
		}

		stop(STATUS.COUNTING)

		// 結束時間 = 目前毫秒數 + 剩餘秒數 * 1000
		const endTime = Date.now() + time.timeLeft * 1000

		interval = setInterval(() => {
			time.updateTimeLeft(endTime)
			if (time.timeLeft > 0) return
			if (time.isBreakTime) {
				finishBreak()
			} else {
				finishFocus(true)
			}
		}, 250)
	}

	const pause = () => stop(STATUS.PAUSE)

	const reset = () => {
		stop()
		time.resetTimeLeft()
	}

	// completed：倒數真的走完才算一輪，跳過不算
	const finishFocus = (completed) => {
		stop()
		notify('事項完成', list.currentItem)

		if (list.currentItem) list.finishCurrentItem()
		list.clearCurrentItem()
		if (completed) list.addCompletedCount()
		time.resetTimeLeft()

		// 還有未完成事項才需要休息
		if (list.items.length > 0) {
			time.startBreakPhase()
			start()
		} else if (completed) {
			celebrating.value = true
			celebrateTimer = setTimeout(() => {
				celebrating.value = false
			}, 5000)
		}
	}

	const skip = () => finishFocus(false)

	const finishBreak = () => {
		stop()
		notify('休息結束', '回到花園繼續專注吧')
		time.endBreakPhase()
		start()
	}

	// 在休息畫面手動開始休息，專注剩下的時間會保留
	const startRest = () => {
		if (!time.isBreakTime) {
			stop()
			time.startBreakPhase()
		}
		start()
	}

	// 結束休息回到專注，不自動開始
	const backToFocus = () => {
		if (!time.isBreakTime) return
		stop()
		time.endBreakPhase()
	}

	const startFocus = () => {
		backToFocus()
		start()
	}

	return {
		status,
		celebrating,
		start,
		pause,
		reset,
		skip,
		startRest,
		backToFocus,
		startFocus,
	}
})
