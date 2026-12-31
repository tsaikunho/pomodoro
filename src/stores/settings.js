import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { ALARMS } from '@/constants/alarms'
import { deleteCustomAlarm, loadCustomAlarm, saveCustomAlarm } from '@/utils/custom-alarm-db'

// 自訂鈴聲固定使用的 id
export const CUSTOM_ALARM_ID = 0
export const MAX_ALARM_MB = 10

// 確認瀏覽器能播放這個檔案
const canPlay = (url) =>
	new Promise((resolve) => {
		const audio = new Audio()
		audio.addEventListener('loadedmetadata', () => resolve(true))
		audio.addEventListener('error', () => resolve(false))
		audio.src = url
	})

export const useSettingsStore = defineStore(
	'settings',
	() => {
		// 使用者選擇的鈴聲 id
		const selectedAlarmId = ref(ALARMS[0].id)
		// 自訂鈴聲的檔名
		const customName = ref('')
		// 自訂鈴聲的暫時網址，重新整理後從 IndexedDB 重新產生
		const customUrl = ref('')

		const alarms = computed(() => {
			if (!customUrl.value) return ALARMS
			return [...ALARMS, { id: CUSTOM_ALARM_ID, name: customName.value, file: customUrl.value }]
		})

		// 動態取得使用者選擇的鈴聲
		const selectedAlarm = computed(() => {
			return alarms.value.find((alarm) => alarm.id === selectedAlarmId.value) ?? ALARMS[0]
		})

		const setCustomUrl = (url) => {
			if (customUrl.value) URL.revokeObjectURL(customUrl.value)
			customUrl.value = url
		}

		// 上傳成功回傳空字串，失敗回傳原因
		const uploadAlarm = async (file) => {
			if (file.size > MAX_ALARM_MB * 1024 * 1024) return `檔案超過 ${MAX_ALARM_MB} MB`

			const url = URL.createObjectURL(file)
			if (!(await canPlay(url))) {
				URL.revokeObjectURL(url)
				return '這個檔案無法播放，請改用 MP3、WAV 或 M4A'
			}

			try {
				await saveCustomAlarm(file)
			} catch {
				URL.revokeObjectURL(url)
				return '儲存失敗，瀏覽器的儲存空間可能不足或被停用'
			}

			setCustomUrl(url)
			customName.value = file.name
			selectedAlarmId.value = CUSTOM_ALARM_ID
			return ''
		}

		const removeCustomAlarm = async () => {
			await deleteCustomAlarm()
			setCustomUrl('')
			customName.value = ''
			if (selectedAlarmId.value === CUSTOM_ALARM_ID) selectedAlarmId.value = ALARMS[0].id
		}

		// 開啟網站時讀回自訂鈴聲
		loadCustomAlarm()
			.then((file) => {
				if (file) setCustomUrl(URL.createObjectURL(file))
			})
			.catch(() => {})

		return {
			selectedAlarmId,
			customName,
			alarms,
			selectedAlarm,
			uploadAlarm,
			removeCustomAlarm,
		}
	},
	{
		persist: {
			key: 'pomodoro-settings',
			pick: ['selectedAlarmId', 'customName'],
			// 之前選的鈴聲已經移除時，改選第一個
			afterHydrate: ({ store }) => {
				const isExist =
					ALARMS.some((alarm) => alarm.id === store.selectedAlarmId) ||
					(store.selectedAlarmId === CUSTOM_ALARM_ID && store.customName)
				if (!isExist) store.selectedAlarmId = ALARMS[0].id
			},
		},
	},
)
