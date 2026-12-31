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
              <tr v-for="alarm in settings.alarms" :key="alarm.id">
                <td class="name">{{ alarm.name }}</td>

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

      <v-col class="text-center" cols="12">
        <h2>自己的鈴聲</h2>
        <p class="note">音檔只存在這台裝置的瀏覽器裡，不會上傳到網路。時間到最多播放 30 秒。</p>

        <v-file-input
          accept="audio/*"
          :disabled="uploading"
          :error-messages="uploadError"
          :label="`選擇音檔 (${MAX_ALARM_MB} MB 以內)`"
          :loading="uploading"
          :model-value="null"
          prepend-icon="mdi-music-note-plus"
          variant="outlined"
          @update:model-value="onFileChange"
        />

        <v-btn
          v-if="settings.customName"
          prepend-icon="mdi-delete"
          rounded="pill"
          variant="tonal"
          @click="onRemoveClick"
        >
          移除自己的鈴聲
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onUnmounted, ref } from 'vue'
import { MAX_ALARM_MB, useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()

// 試聽中的鈴聲 id，null 代表沒有播放
const playingId = ref(null)
const audio = new Audio()
audio.addEventListener('ended', () => {
  playingId.value = null
})

const stop = () => {
  audio.pause()
  playingId.value = null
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

const uploading = ref(false)
const uploadError = ref('')

const onFileChange = async (value) => {
  const file = Array.isArray(value) ? value[0] : value
  if (!file) return
  stop()
  uploading.value = true
  uploadError.value = await settings.uploadAlarm(file)
  uploading.value = false
}

const onRemoveClick = () => {
  stop()
  settings.removeCustomAlarm()
}

// 離開頁面時停止播放
onUnmounted(stop)
</script>

<style scoped>
.name {
  overflow-wrap: anywhere;
}

.note {
  margin: 4px 0 12px;
  font-size: 0.9rem;
}
</style>

<route lang="yaml">
meta:
  title: 設定
</route>
