<!-- 休息畫面的花園茶亭 -->
<template>
	<svg aria-hidden="true" viewBox="0 0 400 330">
		<!-- 噴水池 -->
		<g transform="translate(340 225)">
			<path d="M0 -75 Q-34 -68 -30 -30 M0 -75 Q34 -68 30 -30" fill="none" stroke="#BDE7F5" stroke-width="7" />
			<rect fill="#E4E4EC" height="70" width="12" x="-6" y="-62" />
			<path d="M-32 -30 H32 Q24 -12 0 -12 Q-24 -12 -32 -30 Z" fill="#F4F4F8" />
			<path d="M-55 8 H55 Q46 42 0 42 Q-46 42 -55 8 Z" fill="#EDEDF3" />
			<ellipse cy="8" fill="#A9DDF2" rx="52" ry="8" />
		</g>

		<ellipse cx="180" cy="290" fill="#EBD9B4" rx="165" ry="24" />

		<!-- 柱子與屋頂 -->
		<g fill="#FFF9EC" stroke="#E3D3AE" stroke-width="2">
			<rect height="220" width="14" x="55" y="70" />
			<rect height="220" width="14" x="292" y="70" />
		</g>
		<path d="M25 82 Q80 66 180 4 Q280 66 335 82 Z" fill="#9CCBA0" />
		<path d="M180 6 Q150 50 100 80 M180 6 V80 M180 6 Q210 50 260 80" fill="none" stroke="#C9E5C4" stroke-width="3" />
		<path d="M25 82 q19 18 39 0 q19 18 39 0 q19 18 39 0 q19 18 39 0 q19 18 39 0 q19 18 39 0 q19 18 39 0 q19 18 37 0 Z" fill="#FFF3D6" />

		<!-- 窗簾 -->
		<g fill="#FFFDF8" opacity="0.92">
			<path d="M66 92 H140 Q90 130 88 180 Q105 240 80 285 H62 Z" />
			<path d="M295 92 H222 Q272 130 274 180 Q256 240 282 285 H298 Z" />
		</g>

		<!-- 吊燈 -->
		<path d="M180 92 V112" stroke="#8A6A3B" stroke-width="3" />
		<circle cx="180" cy="134" fill="#FFE39A" opacity="0.45" r="34" />
		<path d="M164 122 L180 110 L196 122 L190 154 H170 Z" fill="#FFD66B" stroke="#8A6A3B" stroke-width="3" />

		<!-- 椅子與睡覺的貓 -->
		<g stroke="#E5B65A" stroke-width="4">
			<rect fill="#EE9CB0" height="80" rx="26" width="78" x="90" y="160" />
			<rect fill="#F5B3C2" height="24" rx="12" width="96" x="82" y="232" />
			<path d="M92 256 L86 288 M168 256 L174 288" />
		</g>
		<g fill="#FFFAF0" stroke="#D9BE92" stroke-width="2">
			<ellipse cx="135" cy="224" rx="38" ry="18" />
			<path d="M95 222 L95 196 L107 205 Q116 202 122 206 L132 198 L132 222 Q114 240 95 222 Z" />
			<path d="M102 218 q4 4 8 0 M118 218 q4 4 8 0" fill="none" stroke="#8A6A3B" />
			<path d="M170 222 Q180 240 140 240" fill="none" stroke="#F2C58A" stroke-width="9" />
		</g>

		<!-- 茶桌 -->
		<path d="M190 232 Q245 220 300 232 L312 288 Q245 300 178 288 Z" fill="#FFFDF8" stroke="#E3D3AE" stroke-width="2" />
		<g stroke="#D9A0AE" stroke-width="2">
			<path d="M228 228 Q214 196 245 196 Q276 196 262 228 Z" fill="#FFF" />
			<path d="M263 208 Q284 202 280 220 M229 214 L208 200" fill="none" />
			<circle cx="245" cy="192" fill="#F59DB3" r="5" />
			<path d="M190 218 H214 Q212 232 202 232 Q192 232 190 218 Z" fill="#FFF" />
		</g>
		<g fill="#E2A857">
			<circle cx="276" cy="227" r="8" />
			<circle cx="290" cy="228" r="8" />
			<circle cx="283" cy="218" r="8" />
		</g>

		<!-- 藤蔓與玫瑰 -->
		<g v-for="(leaf, i) in VINES" :key="i" :transform="`translate(${leaf[0]} ${leaf[1]}) rotate(${i * 67})`">
			<ellipse cx="9" fill="#6FAE55" rx="12" ry="6" />
			<ellipse cx="-7" cy="6" fill="#8CC46A" rx="10" ry="5" />
			<g v-if="i % 3 === 0">
				<circle fill="#F59DB3" r="10" />
				<path d="M-5 0 A5 5 0 1 1 3 4" fill="none" stroke="#D96C8C" stroke-width="2" />
			</g>
		</g>
	</svg>
</template>

<script setup>
// 藤蔓葉子位置 [x, y]
const VINES = [
	[35, 80], [58, 72], [80, 65], [102, 54], [124, 42], [146, 28], [168, 14], [180, 8],
	[198, 17], [220, 31], [242, 46], [264, 57], [286, 66], [308, 74], [328, 80],
	[62, 100], [58, 126], [64, 152], [57, 178], [63, 204], [58, 232], [64, 258], [52, 282],
	[298, 102], [302, 130], [295, 158], [301, 186],
]
</script>

<style scoped>
svg {
	display: block;
	width: 100%;
	height: auto;
}
</style>
