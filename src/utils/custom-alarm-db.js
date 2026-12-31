// 自訂鈴聲存在瀏覽器的 IndexedDB，不會上傳到任何地方
// (localStorage 只能存文字且容量小，放不下音檔)
const DB_NAME = 'pomodoro'
const STORE_NAME = 'alarm'
const KEY = 'custom'

const openDb = () =>
	new Promise((resolve, reject) => {
		const request = indexedDB.open(DB_NAME, 1)
		request.addEventListener('upgradeneeded', () => request.result.createObjectStore(STORE_NAME))
		request.addEventListener('success', () => resolve(request.result))
		request.addEventListener('error', () => reject(request.error))
	})

const run = async (mode, action) => {
	const db = await openDb()
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(STORE_NAME, mode)
		const request = action(transaction.objectStore(STORE_NAME))
		transaction.addEventListener('complete', () => {
			db.close()
			resolve(request.result)
		})
		transaction.addEventListener('abort', () => {
			db.close()
			reject(transaction.error)
		})
	})
}

export const loadCustomAlarm = () => run('readonly', (store) => store.get(KEY))
export const saveCustomAlarm = (file) => run('readwrite', (store) => store.put(file, KEY))
export const deleteCustomAlarm = () => run('readwrite', (store) => store.delete(KEY))
