# 🌼 Fantasy Garden 番茄鐘

把番茄鐘變成一座童話花園：開始專注後，番茄會變成馬車駛向城堡；每完成一輪專注，花園就多開一朵花。

🔗 **線上版**：<https://tsaikunho.github.io/pomodoro/>

使用 Vue 3 + Vite + Vuetify + Pinia 製作，支援手機與電腦，也可以安裝成 App（PWA）。

## 特色

- **會說故事的倒數**：馬車在小路上的位置就是專注進度，城堡時鐘也會從 11 點走到 12 點
- **四種場景**：尚未開始、專注、暫停（仙女打瞌睡）、休息（天空變成暖色、城堡亮燈）
- **花園成長**：每完成一輪專注開一朵花，最多 12 朵；跳過的不算
- **計時動畫**：專注最後 10 秒數字跳動，完成時放煙火
- **按鈕互動**：按下「開始」冒出星光，按鈕有按壓與滑過效果
- **手機友善**：導覽列在底部、數字隨螢幕縮放
- **尊重系統設定**：開啟「減少動態效果」時會關閉動畫

### 彩蛋

| 彩蛋 | 觸發方式 |
| --- | --- |
| 🧚 仙女飛過天空 | 連點白雲上的粉紅花 5 下（每下間隔 1 秒內） |
| 👠 玻璃鞋 | 完成第 1 輪專注 |
| 🪄 魔杖 | 完成第 4 輪專注 |
| 👑 皇冠 | 完成第 8 輪專注 |

### 快速開始

```bash
npm install
npm run dev
```

開發模式的專注是 5 秒、休息 3 秒，方便測試；正式版是 25 分鐘、5 分鐘。

### 素材來源

- 番茄鐘圖示：[Pomodoro technique icons created by Magnific - Flaticon](https://www.flaticon.com/free-icons/pomodoro-technique)
- 場景、花朵與角色：以 SVG 繪製，程式在 `src/components/FairyScene.vue`

---

# 製作教學

本文件依照**實際製作的先後順序**，一步一步說明如何完成一個番茄鐘網頁。

- 標示 ✅ 的步驟：本資料夾已完成，可對照程式碼閱讀
- 標示 🔧 的步驟：尚未完成，依照說明把程式碼加進去即可
- 教學示範的是基本版，花園主題、動畫與彩蛋請直接看 `src/` 的程式碼，部分寫法會和教學不同

---

## 目錄

0. [成品功能與專案結構](#0-成品功能與專案結構)
1. [✅ 建立專案](#1--建立專案)
2. [✅ 設定 Vuetify（語系、主題、驗證規則）](#2--設定-vuetify語系主題驗證規則)
3. [✅ 路由與導覽列（File Router）](#3--路由與導覽列file-router)
4. [✅ 每個頁面的標題（route meta）](#4--每個頁面的標題route-meta)
5. [✅ 事項 Store 基本版（新增）](#5--事項-store-基本版新增)
6. [✅ 事項頁：新增事項與表單驗證](#6--事項頁新增事項與表單驗證)
7. [✅ ListItem 元件：編輯與刪除接上 Store](#7--listitem-元件編輯與刪除接上-store)
8. [✅ 已完成事項清單](#8--已完成事項清單)
9. [✅ 鈴聲常數與設定頁](#9--鈴聲常數與設定頁)
10. [🔧 桌面通知開關](#10--桌面通知開關)
11. [✅ 時間設定（環境變數 .env）](#11--時間設定環境變數-env)
12. [✅ 擴充事項 Store：倒數、休息、完成](#12--擴充事項-store倒數休息完成)
13. [✅ 首頁：番茄鐘計時器](#13--首頁番茄鐘計時器)
14. [✅ 切換頁面時保留計時狀態（keep-alive）](#14--切換頁面時保留計時狀態keep-alive)
15. [✅ 資料保存（pinia-plugin-persistedstate）](#15--資料保存pinia-plugin-persistedstate)
16. [✅ 打包與部署](#16--打包與部署)
17. [完成檢查清單與常見問題](#17-完成檢查清單與常見問題)

---

## 0. 成品功能與專案結構

### 功能

| 頁面 | 路徑 | 功能 |
| --- | --- | --- |
| 首頁 | `/` | 顯示目前事項、倒數時間，可開始、暫停、跳過；時間到會響鈴並自動進入休息 |
| 事項 | `/list` | 新增、編輯、刪除未完成事項；檢視、刪除已完成事項 |
| 設定 | `/settings` | 選擇與試聽鈴聲 |

### 番茄鐘流程

```
[未完成清單] --開始--> [專注 25 分鐘] --時間到--> 響鈴、移入[已完成]
                                         |
                                         v
                                   [休息 5 分鐘] --時間到--> 響鈴
                                         |
                    還有事項？ 是 → 自動開始下一個事項；否 → 停止
```

### 專案結構

```
src/
├─ App.vue                 # 版面：導覽列 + router-view
├─ main.js                 # 進入點
├─ assets/                 # 鈴聲音檔 alarm.mp3、yay.mp3，通知圖示 icon.png
├─ components/
│  ├─ DigitNumber.vue      # 七段顯示器數字
│  ├─ FairyScene.vue       # 花園場景、動畫與仙女彩蛋
│  └─ ListItem.vue         # 一列事項（顯示 / 編輯 / 刪除）
├─ constants/
│  ├─ alarms.js            # 鈴聲清單
│  └─ treasures.js         # 寶物彩蛋清單
├─ pages/                  # File Router：檔名就是路由
│  ├─ index.vue            # /         番茄鐘
│  ├─ list.vue             # /list     事項
│  └─ settings.vue         # /settings 設定
├─ plugins/
│  ├─ index.js             # 註冊 Vuetify、Pinia、Router
│  └─ vuetify.js           # Vuetify 設定、花園主題配色
├─ router/index.js         # 路由設定、頁面標題
└─ stores/
   ├─ index.js             # 建立 Pinia、啟用資料保存
   ├─ list.js              # 事項資料、完成輪數
   ├─ settings.js          # 設定資料
   └─ time.js              # 倒數時間、休息狀態
```

---

## 1. ✅ 建立專案

```bash
npm create vuetify@latest
```

建立時的選項：

- 語言：**JavaScript**（不使用 TypeScript）
- 套件管理：**npm**
- 功能：**ESLint、Pinia、Vuetify MCP、File Router**

建立完成後：

```bash
npm install
npm run dev
```

瀏覽器打開 <http://localhost:3000>（port 設定在 `vite.config.mjs` 的 `server.port`）。

> 📌 重點：`vite.config.mjs` 裡的 `VueRouter()` 外掛會讀取 `src/pages/` 自動產生路由，`Vuetify({ autoImport: true })` 會自動引入用到的 Vuetify 元件，所以不必手動 import `v-btn` 等元件。

---

## 2. ✅ 設定 Vuetify（語系、主題、驗證規則）

### 2-1 語系與主題：`src/plugins/vuetify.js`

```js
import { createVuetify } from 'vuetify'
import { zhHant } from 'vuetify/locale'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

export default createVuetify({
  theme: {
    defaultTheme: 'system', // 跟隨作業系統的深色 / 淺色模式
  },
  locale: {
    locale: 'zhHant', // 元件內建文字與驗證訊息改成繁體中文
    messages: { zhHant },
  },
})
```

### 2-2 註冊外掛：`src/plugins/index.js`

```js
import { createPinia } from 'pinia'
import { createRulesPlugin } from 'vuetify'
import router from '../router'
import vuetify from './vuetify'

export function registerPlugins (app) {
  app.use(vuetify)
  app.use(createRulesPlugin({}, vuetify.locale)) // 內建驗證規則，之後用 useRules() 取得
  app.use(createPinia())
  app.use(router)
}
```

> 📌 `createRulesPlugin` 註冊後，元件裡就能用 `useRules()` 取得 `rules.required()`、`rules.minLength(3)` 等規則，錯誤訊息會依照語系顯示中文。

---

## 3. ✅ 路由與導覽列（File Router）

### 3-1 路由：`src/router/index.js`

```js
import { createRouter, createWebHashHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL), // 網址會是 /#/list，部署到靜態主機不會 404
  routes,
})

router.afterEach(to => {
  document.title = '番茄鐘 | ' + to.meta.title
})

export default router
```

### 3-2 建立頁面

在 `src/pages/` 新增三個檔案，路由就會自動產生：

| 檔案 | 路由 |
| --- | --- |
| `index.vue` | `/` |
| `list.vue` | `/list` |
| `settings.vue` | `/settings` |

### 3-3 導覽列：`src/App.vue`

```vue
<template>
  <v-app>
    <v-app-bar color="primary">
      <v-container class="d-flex align-center">
        <v-app-bar-title>番茄鐘</v-app-bar-title>

        <v-btn v-for="link in links" :key="link.to" :prepend-icon="link.icon" :to="link.to">
          {{ link.text }}
        </v-btn>
      </v-container>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
  const links = [
    { icon: 'mdi-home', to: '/', text: '首頁' },
    { icon: 'mdi-format-list-checkbox', to: '/list', text: '事項' },
    { icon: 'mdi-cog', to: '/settings', text: '設定' },
  ]
</script>
```

> 📌 用陣列 + `v-for` 產生按鈕，之後要加頁面只要在 `links` 加一筆資料。

---

## 4. ✅ 每個頁面的標題（route meta）

`router.afterEach` 會讀取 `to.meta.title` 當作網頁標題。目前只有 `settings.vue` 有設定，其他頁面會顯示「番茄鐘 | undefined」。

在 `src/pages/index.vue` 最下方加上：

```vue
<route lang="yaml">
meta:
  title: 首頁
</route>
```

在 `src/pages/list.vue` 最下方加上：

```vue
<route lang="yaml">
meta:
  title: 事項
</route>
```

---

## 5. ✅ 事項 Store 基本版（新增）

`src/stores/list.js`：用 Pinia 的 setup 寫法，`ref` 是資料、函式是操作資料的方法。

```js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useListStore = defineStore('list', () => {
  const items = ref([]) // 未完成事項
  const id = ref(1)     // 自動遞增的編號，當作 v-for 的 key

  const addItem = (text) => {
    items.value.push({
      id: id.value++,
      text,
    })
  }

  return {
    items,
    id,
    addItem,
  }
})
```

> 📌 所有在 return 裡的東西，元件都能透過 `const list = useListStore()` 取用；修改資料一律寫成 store 的方法，元件只負責呼叫。

---

## 6. ✅ 事項頁：新增事項與表單驗證

`src/pages/list.vue` 的重點：

```vue
<v-text-field
  ref="newItemTextField"
  v-model="newItem"
  append-icon="mdi-plus"
  clearable
  hint="三個字以上才能新增"
  label="新增事項"
  :rules="[rules.required(), rules.minLength(3)]"
  variant="outlined"
  @click:append="addItem"
  @keydown.enter="addItem"
  @update:focused="onNewItemFocusUpdate"
/>
```

```js
import { nextTick, ref, useTemplateRef } from 'vue'
import { useRules } from 'vuetify'
import { useListStore } from '@/stores/list'

const rules = useRules()
const list = useListStore()

const newItem = ref('')
const newItemTextField = useTemplateRef('newItemTextField')

const addItem = () => {
  if (!newItemTextField.value.isValid) return // 驗證沒過就不新增
  list.addItem(newItem.value)
  newItemTextField.value.reset() // 清空並重置驗證
}

// 欄位失去焦點且沒輸入時，不要顯示紅字
const onNewItemFocusUpdate = async (focus) => {
  if (!focus && !newItem.value) {
    await nextTick()
    newItemTextField.value.resetValidation()
  }
}
```

> 📌 `useTemplateRef('名稱')` 對應模板上的 `ref="名稱"`，可以呼叫元件提供的 `isValid`、`reset()`、`resetValidation()`。

---

## 7. ✅ ListItem 元件：編輯與刪除接上 Store

### 7-1 ListItem 元件（`src/components/ListItem.vue`）

每一列事項是一個元件，用 `edit` 切換「顯示模式」與「編輯模式」：

| 模式 | 第一欄 | 第二欄按鈕 |
| --- | --- | --- |
| 顯示（`edit = false`） | 事項文字 | ✏️ 編輯、🗑️ 刪除 |
| 編輯（`edit = true`） | `v-text-field` 輸入框 | ↩️ 取消、✔️ 儲存 |

```js
const props = defineProps({
  item: {
    type: Object,
  },
})

const emit = defineEmits(['update', 'delete'])

const textField = useTemplateRef('textField')

const edit = ref(false)
const model = ref('')

// 進入編輯：把原本的文字複製到輸入框
const startEdit = () => {
  model.value = props.item.text
  edit.value = true
}

// 取消：直接回到顯示模式，原本資料不受影響
const cancelEdit = () => {
  edit.value = false
}

// 儲存：驗證通過才把新文字傳給父元件
const submitEdit = () => {
  if (!textField.value.isValid) return
  emit('update', model.value)
  edit.value = false
}
```

刪除按鈕直接在模板呼叫 `@click="emit('delete')"`。

> 📌 編輯時改的是元件自己的 `model`，不是直接改 `props.item.text`。props 是唯讀的，要修改資料必須用 emit 通知父元件。

### 7-2 Store 加上編輯、刪除方法（`src/stores/list.js`）

```js
const editItem = (itemId, text) => {
  const idx = items.value.findIndex((item) => item.id === itemId)
  items.value[idx].text = text
}

const delItem = (itemId) => {
  const idx = items.value.findIndex((item) => item.id === itemId)
  items.value.splice(idx, 1)
}

return {
  items,
  id,
  addItem,
  editItem,
  delItem,
}
```

> 📌 用 `id` 找出事項在陣列中的位置（`findIndex`），而不是直接用 `v-for` 的 index，這樣之後清單順序改變也不會改錯筆。
> 📌 `splice(idx, 1)` 會從 `idx` 的位置刪除 1 筆。

### 7-3 事項頁接收事件（`src/pages/list.vue`）

```vue
<list-item
  v-for="item in list.items"
  :key="item.id"
  :item="item"
  @delete="list.delItem(item.id)"
  @update="(text) => list.editItem(item.id, text)"
/>
```

> 📌 `(text) => ...` 的 `text` 就是子元件 `emit('update', model.value)` 傳出來的新文字（也可以寫成 `list.editItem(item.id, $event)`，意思相同）。
> 📌 資料流方向：**父傳子用 props，子傳父用 emit，真正修改資料在 store**。

```
list.vue ──props: item──▶ ListItem.vue
   ▲                          │
   └──emit('update', text)────┘
   └──emit('delete')──────────┘
   │
   ▼
list.editItem() / list.delItem()  （Pinia store 修改資料）
```

### 7-4 🔧 沒有事項時的提示（選做）

```vue
<tbody>
  <list-item v-for="item in list.items" ... />
  <tr v-if="list.items.length === 0">
    <td class="text-center" colspan="2">沒有事項</td>
  </tr>
</tbody>
```

---

## 8. ✅ 已完成事項清單

### 8-1 Store（`src/stores/list.js`）

```js
const finishedItems = ref([]) // 已完成事項

const delFinishedItem = (itemId) => {
  const idx = finishedItems.value.findIndex((item) => item.id === itemId)
  finishedItems.value.splice(idx, 1)
}
```

記得加到 `return`。把事項移到已完成的動作會在[步驟 12](#12--擴充事項-store倒數休息完成)計時結束時處理。

### 8-2 事項頁（`src/pages/list.vue`）

在未完成的 `<v-col>` 後面再加一個區塊：

```vue
<v-col cols="12">
  <h1 class="text-center">已完成</h1>
</v-col>

<v-col cols="12">
  <v-table>
    <thead>
      <tr>
        <th>名稱</th>
        <th>操作</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="item in list.finishedItems" :key="item.id">
        <td>{{ item.text }}</td>
        <td>
          <v-btn icon="mdi-delete" @click="list.delFinishedItem(item.id)" />
        </td>
      </tr>

      <tr v-if="list.finishedItems.length === 0">
        <td class="text-center" colspan="2">沒有事項</td>
      </tr>
    </tbody>
  </v-table>
</v-col>
```

---

## 9. ✅ 鈴聲常數與設定頁

### 9-1 鈴聲清單：`src/constants/alarms.js`

```js
import fileAlarm from '@/assets/alarm.mp3'
import fileYay from '@/assets/yay.mp3'

export const ALARMS = [
  { id: 1, name: '鬧鐘', file: fileAlarm },
  { id: 2, name: 'Yay', file: fileYay },
]
```

> 📌 用 `import` 引入音檔，Vite 打包時會自動處理檔名與路徑。不會改變的資料放在 `constants/`，會改變的放 store。

### 9-2 設定 Store：`src/stores/settings.js`

```js
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { ALARMS } from '@/constants/alarms'

export const useSettingsStore = defineStore('settings', () => {
  const selectedAlarmId = ref(1) // 只存 id

  // 用 id 找出完整的鈴聲資料
  const selectedAlarm = computed(() => {
    return ALARMS.find(alarm => alarm.id === selectedAlarmId.value)
  })

  return {
    selectedAlarmId,
    selectedAlarm,
  }
})
```

> 📌 store 只存 `id`，鈴聲的檔案路徑用 `computed` 算出來。這樣之後保存到 localStorage 時，就不會存到打包後會變動的檔案路徑。

### 9-3 設定頁：`src/pages/settings.vue`

用 `v-radio-group` 包住表格，每一列放一個 `<audio controls>` 試聽和一個 `<v-radio :value="alarm.id">`，選到的值會寫回 `settings.selectedAlarmId`。

---

## 10. 🔧 桌面通知開關

### 10-1 Store（`src/stores/settings.js`）

```js
const notify = ref(false) // 是否開啟桌面通知
```

加到 `return`。

### 10-2 設定頁（`src/pages/settings.vue`）

在鈴聲表格下方加一個開關：

```vue
<v-col cols="12">
  <h2 class="text-center">通知</h2>
  <v-switch
    v-model="settings.notify"
    color="primary"
    label="時間到時顯示桌面通知"
    @update:model-value="onNotifyChange"
  />
</v-col>
```

```js
// 開啟時向瀏覽器要求通知權限，使用者拒絕就把開關關回去
const onNotifyChange = async (value) => {
  if (!value) return
  const permission = await Notification.requestPermission()
  if (permission !== 'granted') {
    settings.notify = false
  }
}
```

---

## 11. ✅ 時間設定（環境變數 .env）

開發時如果每次都要等 25 分鐘很難測試，所以把時間放到環境變數，開發與正式版用不同數值。

在專案根目錄新增 `.env`（正式版，單位：秒）：

```
VITE_TIME=1500
VITE_TIME_BREAK=300
```

新增 `.env.development`（`npm run dev` 時會覆蓋上面的值）：

```
VITE_TIME=10
VITE_TIME_BREAK=5
```

> 📌 只有 `VITE_` 開頭的變數會給前端使用，讀取方式是 `import.meta.env.VITE_TIME`。
> 📌 讀到的值是**字串**，要用 `parseInt()` 轉成數字。
> 📌 修改 `.env` 後要重新執行 `npm run dev` 才會生效。

---

## 12. ✅ 擴充事項 Store：倒數、休息、完成

把 `src/stores/list.js` 擴充成完整版本：

```js
import { defineStore } from 'pinia'
import { ref } from 'vue'

const TIME = parseInt(import.meta.env.VITE_TIME)
const TIME_BREAK = parseInt(import.meta.env.VITE_TIME_BREAK)

export const useListStore = defineStore('list', () => {
  const items = ref([])         // 未完成事項
  const finishedItems = ref([]) // 已完成事項
  const currentItem = ref('')   // 目前正在進行的事項文字
  const id = ref(1)
  const isBreak = ref(false)    // 現在是不是休息時間
  const timeleft = ref(TIME)    // 剩餘秒數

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

  // 開始新的一輪：休息時顯示「休息一下」，否則從未完成清單取出第一筆
  const setCurrentItem = () => {
    currentItem.value = isBreak.value ? '休息一下' : items.value.shift().text
  }

  // 每秒呼叫一次
  const countdown = () => {
    timeleft.value--
  }

  // 一輪結束：專注結束就移到已完成，接著切換 專注 ⇄ 休息
  const setFinishItem = () => {
    if (!isBreak.value) {
      finishedItems.value.push({
        id: id.value++,
        text: currentItem.value,
      })
    }
    currentItem.value = ''
    isBreak.value = !isBreak.value
    timeleft.value = isBreak.value ? TIME_BREAK : TIME
  }

  return {
    items,
    finishedItems,
    currentItem,
    id,
    isBreak,
    timeleft,
    addItem,
    editItem,
    delItem,
    delFinishedItem,
    setCurrentItem,
    countdown,
    setFinishItem,
  }
})
```

> 📌 變數不能取名為 `break`，因為 `break` 是 JavaScript 保留字，所以用 `isBreak`。
> 📌 `shift()` 會從陣列取出並移除第一筆，事項開始後就不會留在未完成清單。

---

## 13. ✅ 首頁：番茄鐘計時器

把 `src/pages/index.vue` 改成：

```vue
<template>
  <v-container>
    <v-row>
      <v-col class="text-center" cols="12">
        <h1>{{ currentText }}</h1>
        <h2 class="text-h1 my-8">{{ currentTime }}</h2>
      </v-col>

      <v-col class="text-center" cols="12">
        <v-btn
          class="mx-2"
          :disabled="status === STATUS.COUNTING || (!list.currentItem && list.items.length === 0 && !list.isBreak)"
          icon="mdi-play"
          @click="startTimer"
        />
        <v-btn
          class="mx-2"
          :disabled="status !== STATUS.COUNTING"
          icon="mdi-pause"
          @click="pauseTimer"
        />
        <v-btn
          class="mx-2"
          :disabled="!list.currentItem"
          icon="mdi-skip-next"
          @click="finishTimer"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { computed, ref } from 'vue'
  import { useListStore } from '@/stores/list'
  import { useSettingsStore } from '@/stores/settings'

  const list = useListStore()
  const settings = useSettingsStore()

  // 計時狀態
  const STATUS = {
    STOP: 0,
    COUNTING: 1,
    PAUSE: 2,
  }
  const status = ref(STATUS.STOP)

  let timer = 0

  // 標題文字
  const currentText = computed(() => {
    if (list.currentItem) return list.currentItem
    if (list.items.length > 0 || list.isBreak) return '點擊開始'
    return '沒有事項'
  })

  // 秒數轉成 mm:ss
  const currentTime = computed(() => {
    const m = Math.floor(list.timeleft / 60).toString().padStart(2, '0')
    const s = (list.timeleft % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  })

  const startTimer = () => {
    // 沒有進行中的事項（不是暫停後繼續），才取新的一輪
    if (!list.currentItem) {
      list.setCurrentItem()
    }

    status.value = STATUS.COUNTING

    timer = setInterval(() => {
      list.countdown()
      if (list.timeleft <= 0) {
        finishTimer()
      }
    }, 1000)
  }

  const pauseTimer = () => {
    clearInterval(timer)
    status.value = STATUS.PAUSE
  }

  const finishTimer = () => {
    clearInterval(timer)
    status.value = STATUS.STOP

    // 1. 播放設定頁選擇的鈴聲
    const audio = new Audio(settings.selectedAlarm.file)
    audio.play()

    // 2. 桌面通知（要在 setFinishItem 之前，否則 currentItem 已被清空）
    if (settings.notify && Notification.permission === 'granted') {
      new Notification('時間到', {
        body: list.currentItem,
      })
    }

    // 3. 移到已完成、切換專注 / 休息
    list.setFinishItem()

    // 4. 還有事項或接下來是休息，就自動開始下一輪
    if (list.items.length > 0 || list.isBreak) {
      startTimer()
    }
  }
</script>

<route lang="yaml">
meta:
  title: 首頁
</route>
```

### 運作邏輯整理

| 動作 | 做了什麼 |
| --- | --- |
| ▶ 開始 | 沒有進行中事項就 `setCurrentItem()`，然後 `setInterval` 每秒 `countdown()` |
| ⏸ 暫停 | `clearInterval` 停止倒數，`currentItem` 保留，再按開始會接著倒數 |
| ⏭ 跳過 | 直接執行 `finishTimer()`，等同時間到 |
| 時間到 | 停止計時 → 響鈴 → 通知 → `setFinishItem()` → 視情況自動開始下一輪 |

> 📌 每次 `setInterval` 前都要確定上一個計時器已經 `clearInterval`，否則會同時有兩個計時器，時間會以兩倍速倒數。按鈕的 `:disabled` 就是用來避免重複按「開始」。

---

## 14. ✅ 切換頁面時保留計時狀態（keep-alive）

切換到「事項」頁再回首頁時，`index.vue` 會被重新建立，`status` 與 `timer` 都會重置，但舊的 `setInterval` 還在跑，造成計時異常。

用 `<keep-alive>` 讓頁面切換時不被銷毀。修改 `src/App.vue`：

```vue
<v-main>
  <router-view v-slot="{ Component }">
    <keep-alive>
      <component :is="Component" />
    </keep-alive>
  </router-view>
</v-main>
```

---

## 15. ✅ 資料保存（pinia-plugin-persistedstate）

目前重新整理頁面，事項與設定都會消失。用外掛把 store 存到 localStorage。

### 15-1 安裝

```bash
npm i pinia-plugin-persistedstate
```

### 15-2 註冊外掛（`src/plugins/index.js`）

```js
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
// ...

export function registerPlugins (app) {
  const pinia = createPinia()
  pinia.use(piniaPluginPersistedstate)

  app.use(vuetify)
  app.use(createRulesPlugin({}, vuetify.locale))
  app.use(pinia)
  app.use(router)
}
```

### 15-3 在 store 開啟保存

setup 寫法的 store，設定放在 `defineStore` 的**第三個參數**。

`src/stores/list.js`：

```js
export const useListStore = defineStore('list', () => {
  // ...原本的內容
}, {
  persist: {
    key: 'pomodoro-list',
  },
})
```

`src/stores/settings.js`：

```js
export const useSettingsStore = defineStore('settings', () => {
  // ...原本的內容
}, {
  persist: {
    key: 'pomodoro-settings',
  },
})
```

> 📌 只有 `ref` 的資料會被保存，`computed`（如 `selectedAlarm`）不會被存，重新整理後會依 `selectedAlarmId` 重新算出來。
> 📌 打開瀏覽器開發者工具 → Application → Local Storage，可以看到 `pomodoro-list`、`pomodoro-settings`。
> 📌 重新整理後如果有進行中的事項，`status` 會是 STOP 但 `currentItem` 還在，按「開始」會從剩餘時間繼續（因為 `startTimer` 只在沒有 `currentItem` 時才取新事項）。

---

## 16. ✅ 打包與部署

### 16-1 設定相對路徑（`vite.config.mjs`）

```js
export default defineConfig({
  base: './', // 放在任何子資料夾都能正確載入檔案
  plugins: [ /* ... */ ],
  // ...
})
```

因為路由使用 `createWebHashHistory`，部署到 GitHub Pages 等靜態主機重新整理不會 404。

### 16-2 檢查與打包

```bash
npm run lint      # 檢查程式碼風格
npm run lint:fix  # 自動修正
npm run build     # 打包到 dist/
npm run preview   # 在本機預覽打包結果
```

### 16-3 部署

本專案使用 GitHub Actions 自動部署，設定在 `.github/workflows/deploy.yml`。推送到 `main` 後會自動打包，並把 `dist/` 放到 `gh-pages` 分支：

```bash
git push origin main
```

第一次使用要到 GitHub 的 **Settings → Pages**，把來源設成 `gh-pages` 分支。

> 📌 打包時使用 `.env.production` 的時間（25 分 / 5 分），開發時使用 `.env.development`（5 秒 / 3 秒）。

---

## 17. 完成檢查清單與常見問題

### 檢查清單

- [ ] 各頁分頁標題正確顯示「番茄鐘 | 首頁 / 事項 / 設定」
- [ ] 新增事項：少於 3 個字無法新增，按 Enter 或 ＋ 都能新增
- [ ] 編輯事項：可修改、可取消；刪除事項正常
- [ ] 首頁按開始後倒數，暫停後可繼續，跳過可直接結束
- [ ] 時間到會響設定頁選擇的鈴聲，開啟通知時會跳出桌面通知
- [ ] 專注結束事項出現在「已完成」，並自動進入休息
- [ ] 休息結束後，若還有事項會自動開始下一個
- [ ] 切換頁面再回首頁，倒數不會亂跳
- [ ] 重新整理後，事項與設定仍然存在
- [ ] `npm run build` 成功，`npm run preview` 功能正常

### 常見問題

| 問題 | 原因 / 解法 |
| --- | --- |
| 分頁標題出現 `undefined` | 該頁面沒有 `<route>` 區塊設定 `meta.title`（步驟 4） |
| 倒數變兩倍速 | 有兩個 `setInterval` 同時在跑：確認按鈕 `disabled` 條件與 keep-alive（步驟 13、14） |
| 時間顯示 `NaN:NaN` | `.env` 沒建立或變數沒加 `VITE_` 前綴，或修改後沒重新啟動 dev server |
| 鈴聲沒有聲音 | 瀏覽器規定要使用者先與頁面互動過才能播放音效；先按過「開始」即可 |
| 通知沒有跳出 | 設定頁開關後要允許瀏覽器通知權限；若曾拒絕，需到瀏覽器網站設定重新允許 |
| 重新整理資料消失 | 確認已 `pinia.use(piniaPluginPersistedstate)` 且 store 有加第三個參數 `persist` |

---

## 附錄：可用指令

| 指令 | 說明 |
| --- | --- |
| `npm install` | 安裝套件 |
| `npm run dev` | 開發模式（http://localhost:3000） |
| `npm run build` | 打包到 `dist/` |
| `npm run preview` | 預覽打包結果 |
| `npm run lint` | ESLint 檢查 |
| `npm run lint:fix` | ESLint 自動修正 |

## 參考文件

- Vuetify：<https://vuetifyjs.com/>
- Vue 3：<https://vuejs.org/>
- Pinia：<https://pinia.vuejs.org/>
- pinia-plugin-persistedstate：<https://prazdevs.github.io/pinia-plugin-persistedstate/>
