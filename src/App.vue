<template>
	<v-app>
		<v-app-bar class="garden-header" color="surface" elevation="0">
			<v-container class="d-flex align-center">
				<router-link class="brand" to="/">🍅 童話花園番茄鐘</router-link>

				<v-spacer />

				<nav v-if="!smAndDown" class="nav-pill">
					<v-btn
						v-for="link in links"
						:key="link.to"
						:prepend-icon="link.icon"
						rounded="pill"
						:to="link.to"
						variant="text"
					>
						{{ link.text }}
					</v-btn>
				</nav>
			</v-container>
		</v-app-bar>

		<v-main class="garden-background">
			<!-- 內頁和休息模式用同一個花園背景，固定在畫面上不跟著捲動 -->
			<garden-scene v-if="!isScenePage" class="page-scene" />

			<div :class="{ 'inner-panel': !isScenePage }">
				<router-view />

				<footer v-if="!isScenePage" class="credit">
					<div>🌿 每一份專注，都是一顆成長的種子 🌿</div>
					<a href="https://www.flaticon.com/free-icons/pomodoro-technique" title="pomodoro technique icons">
						Pomodoro technique icons created by Magnific - Flaticon
					</a>
				</footer>
			</div>
		</v-main>

		<v-bottom-navigation v-if="smAndDown" bg-color="surface" color="primary" grow>
			<v-btn v-for="link in links" :key="link.to" :to="link.to">
				<v-icon :icon="link.icon" />
				<span>{{ link.text }}</span>
			</v-btn>
		</v-bottom-navigation>
	</v-app>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import GardenScene from '@/components/GardenScene.vue'
import { useListStore } from '@/stores/list'
import { useTimeStore } from '@/stores/time'

const { smAndDown } = useDisplay()
const route = useRoute()
const router = useRouter()
const list = useListStore()
const time = useTimeStore()

const links = [
	{ icon: 'mdi-home', to: '/', text: '專注模式' },
	{ icon: 'mdi-coffee', to: '/rest', text: '休息模式' },
	{ icon: 'mdi-chart-bar', to: '/stats', text: '統計' },
	{ icon: 'mdi-cog', to: '/settings', text: '設定' },
]

const SCENE_PATHS = ['/', '/rest']
const isScenePage = computed(() => SCENE_PATHS.includes(route.path))

// 專注和休息切換時，畫面跟著切換
watch(
	() => time.isBreakTime,
	(isBreakTime) => {
		if (isScenePage.value) router.push(isBreakTime ? '/rest' : '/')
	},
)

// 舊版資料會把休息當成目前事項，清掉避免出現在任務清單
if (list.currentItem === '休息一下' && time.isBreakTime) list.clearCurrentItem()
</script>

<style>
html,
body,
.v-application {
	font-family: 'Huninn', 'Microsoft JhengHei', sans-serif;
}

.garden-header {
	border-bottom: 1px solid #e2edd9;
}

.brand {
	color: #2f5b1d;
	font-size: 1.3rem;
	text-decoration: none;
	white-space: nowrap;
}

.nav-pill {
	display: flex;
	gap: 4px;
	padding: 4px;
	background: #f7f8ee;
	border-radius: 999px;
}

.nav-pill .v-btn.v-btn--active {
	background: #3f8028;
	color: #fff;
}

.nav-pill .v-btn--active .v-btn__overlay {
	opacity: 0;
}

.garden-background {
	background: linear-gradient(#dff2fb, #f4f9e6 45%, #e6f3d3);
	min-height: 100vh;
}

.garden-card {
	background: rgb(255 251 235 / 94%);
	border: 3px solid #fff;
	border-radius: 22px;
	box-shadow: 0 8px 22px rgb(76 110 50 / 18%);
	color: #2f5b1d;
}

.garden-background .page-scene {
	position: fixed;
	top: var(--v-layout-top);
	height: calc(100dvh - var(--v-layout-top) - var(--v-layout-bottom));
}

.inner-panel {
	position: relative;
	width: calc(100% - 32px);
	max-width: 760px;
	margin: 16px auto;
	background: rgb(255 251 235 / 90%);
	border: 4px solid #fff;
	border-radius: 28px;
	box-shadow: 0 10px 30px rgb(76 110 50 / 22%);
}

/* 膠囊按鈕 */
.v-btn.pill {
	height: 56px;
	padding: 0 32px;
	background: #fff8e4;
	border: 3px solid #fff;
	box-shadow: 0 5px 14px rgb(90 80 30 / 25%);
	color: #6b4a22;
	font-size: 1.2rem;
}

.v-btn.pill-primary {
	padding: 0 44px;
	background: linear-gradient(#5ea63a, #35701f);
	color: #fff;
}

.v-btn.pill-yellow {
	background: #ffeeb0;
}

.v-btn.pill.v-btn--disabled {
	opacity: 0.6;
}

.credit {
	padding: 20px 12px;
	color: #5d7f4c;
	font-size: 13px;
	text-align: center;
}

.credit a {
	color: inherit;
	font-size: 11px;
}
</style>
