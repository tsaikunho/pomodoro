<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-center">設定</h1>
      </v-col>

      <v-col cols="12">
        <v-radio-group v-model="settings.selectedAlarmId">
          <v-table>
            <thead>
              <tr>
                <th>名稱</th>
                <th>試聽</th>
                <th>選擇</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="alarm in ALARMS" :key="alarm.id">
                <td>{{ alarm.name }}</td>

                <td>
                  <v-btn
                    :aria-label="playingId === alarm.id ? '停止' : '試聽'"
                    color="secondary"
                    :icon="playingId === alarm.id ? 'mdi-stop' : 'mdi-play'"
                    variant="text"
                    @click="togglePlay(alarm)"
                  ></v-btn>
                </td>

                <td>
                  <v-radio :value="alarm.id"></v-radio>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-radio-group>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onUnmounted, ref } from 'vue'
import { ALARMS } from '@/constants/alarms'
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()

// 試聽中的鈴聲 id，0 代表沒有播放
const playingId = ref(0)
const audio = new Audio()
audio.addEventListener('ended', () => {
  playingId.value = 0
})

const stop = () => {
  audio.pause()
  playingId.value = 0
}

const togglePlay = (alarm) => {
  if (playingId.value === alarm.id) {
    stop()
    return
  }
  audio.src = alarm.file
  audio.play()
  playingId.value = alarm.id
}

// 離開頁面時停止播放
onUnmounted(stop)
</script>

<route lang="yaml">
meta:
  title: 設定
</route>
