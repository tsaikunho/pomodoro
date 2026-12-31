<template>
	<v-app>
		<v-app-bar color="surface" elevation="0" class="garden-header">
			<v-container class="d-flex align-center">
				<v-app-bar-title class="brand"> 🌼 Fantasy Garden </v-app-bar-title>

				<template v-if="!smAndDown">
					<v-btn
						v-for="link in links"
						:key="link.to"
						:prepend-icon="link.icon"
						:to="link.to"
						rounded="xl"
						variant="text"
					>
						{{ link.text }}
					</v-btn>
				</template>
			</v-container>
		</v-app-bar>

		<v-main class="garden-background">
			<router-view v-slot="{ Component }">
				<keep-alive include="index">
					<component :is="Component" />
				</keep-alive>
			</router-view>

			<footer class="credit">
				<div>🌿 每一份專注，都是一顆成長的種子 🌿</div>
				<a href="https://www.flaticon.com/free-icons/pomodoro-technique" title="pomodoro technique icons">
					Pomodoro technique icons created by Magnific - Flaticon
				</a>
			</footer>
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
import { useDisplay } from 'vuetify'

const { smAndDown } = useDisplay()

const links = [
	{ icon: 'mdi-home', to: '/', text: '首頁' },
	{ icon: 'mdi-format-list-checkbox', to: '/list', text: '事項' },
	{ icon: 'mdi-cog', to: '/settings', text: '設定' },
]
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap');

html,
body {
	font-family: 'Nunito', 'Microsoft JhengHei', sans-serif;
}

.garden-header {
	border-bottom: 1px solid #e2edd9;
}

.brand {
	color: #477a4d;
	font-weight: 800;
	letter-spacing: 0.5px;
}

.garden-background {
	background:
		radial-gradient(circle at 10% 10%, #fff4d8 0, transparent 28%),
		radial-gradient(circle at 90% 25%, #dff2dc 0, transparent 30%), #f3f9ec;
	min-height: 100vh;
}

.credit {
	padding: 20px 12px;
	color: #729274;
	font-size: 13px;
	text-align: center;
}

.credit a {
	color: inherit;
	font-size: 11px;
}
</style>
