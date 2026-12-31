<template>
	<v-app>
		<v-app-bar color="surface">
			<v-container class="d-flex align-center">
				<v-app-bar-title class="brand">番茄鐘</v-app-bar-title>

				<!-- 電腦版導覽 -->
				<template v-if="!smAndDown">
					<v-btn v-for="link in links" :key="link.to" :prepend-icon="link.icon" :to="link.to">
						{{ link.text }}
					</v-btn>
				</template>
			</v-container>
		</v-app-bar>

		<v-main>
			<!-- Component 代表目前應該顯示的頁面元件 -->
			<router-view v-slot="{ Component }">
				<!--
          keep-alive 被包住的內容不會被銷毀
          include 指定要保留的元件名稱
        -->
				<!-- component 動態元件，用 is 定義顯示什麼元件 -->
				<keep-alive include="index">
					<component :is="Component" />
				</keep-alive>
			</router-view>

			<footer class="credit">
				<a href="https://www.flaticon.com/free-icons/pomodoro-technique" title="pomodoro technique icons">
					Pomodoro technique icons created by Magnific - Flaticon
				</a>
			</footer>
		</v-main>

		<!-- 手機版導覽放在底部，方便單手操作 -->
		<v-bottom-navigation v-if="smAndDown" bg-color="surface" color="secondary" grow>
			<v-btn v-for="link in links" :key="link.to" :to="link.to">
				<v-icon :icon="link.icon"></v-icon>
				<span>{{ link.text }}</span>
			</v-btn>
		</v-bottom-navigation>
	</v-app>
</template>

<script setup>
import { useDisplay } from 'vuetify'

const { smAndDown } = useDisplay()

const links = [
	{ icon: 'mdi-home', to: '/', text: '首頁' },
	{ icon: 'mdi-format-list-checkbox', to: '/list', text: '事項' },
	{ icon: 'mdi-cog', to: '/settings', text: '設定' },
]
</script>

<style>
h1,
.brand {
	font-family: 'Huninn', 'Microsoft JhengHei', sans-serif;
}

.credit {
	padding: 16px;
	font-size: 12px;
	text-align: center;
}

.credit a {
	color: #cfc6f2;
}
</style>
