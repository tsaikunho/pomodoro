<template>
  <svg
    data-name="圖層_1"
    version="1.1"
    :class="{ colon: data === ':' }"
    :viewBox="data === ':' ? '110 0 100 659.31' : '0 0 352.99 659.31'"
    xmlns="http://www.w3.org/2000/svg"
  >
  
  <rect :class="{ active: '02356789'.includes(data) }" x="24.42" y="0" width="272" height="27" rx="13.5" ry="13.5"/>
  <rect :class="{ active: '045689'.includes(data) }" x="-122.5" y="148.25" width="272" height="27" rx="13.5" ry="13.5" transform="translate(175.25 148.25) rotate(90)"/>
  <rect :class="{ active: '01234789'.includes(data) }" x="171.5" y="148.25" width="272" height="27" rx="13.5" ry="13.5" transform="translate(469.25 -145.75) rotate(90)"/>
  <rect :class="{ active: '2345689'.includes(data) }" x="24.42" y="296.25" width="272" height="27" rx="13.5" ry="13.5"/>
  <rect :class="{ active: '0268'.includes(data) }" x="-122.5" y="443.16" width="272" height="27" rx="13.5" ry="13.5" transform="translate(470.16 443.16) rotate(90)"/>
  <rect :class="{ active: '013456789'.includes(data) }" x="171.5" y="443.16" width="272" height="27" rx="13.5" ry="13.5" transform="translate(764.16 149.16) rotate(90)"/>
  <rect :class="{ active: '0235689'.includes(data) }" x="24.42" y="592.5" width="272" height="27" rx="13.5" ry="13.5"/>
  <circle :class="{ active: data === ':' }" cx="160.42" cy="161.75" r="15.75"/>
  <circle :class="{ active: data === ':' }" cx="160.42" cy="456.66" r="15.75"/>

  </svg>
</template>

<script setup>
defineProps({
  color: String,
  data: String,
})
</script>

<style scoped>
svg {
  /* 隨螢幕寬度縮放，手機不會超出畫面 */
  width: clamp(44px, 14vw, 72px);
  aspect-ratio: 352.99 / 659.31;
  filter: drop-shadow(0 0 6px rgb(255 214 107 / 60%));
}

/* 冒號比較窄，高度和數字相同 */
.colon {
  width: calc(clamp(44px, 14vw, 72px) * 100 / 352.99);
  aspect-ratio: 100 / 659.31;
}

rect,
circle {
  fill: transparent;
}

.active {
  fill: v-bind(color);
}
</style>
