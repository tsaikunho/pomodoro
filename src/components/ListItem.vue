<template>
  <tr>
    <td>
      <v-text-field
        v-if="edit"
        ref="textField"
        v-model="model"
        autofocus
        hide-details="auto"
        :rules="[rules.required(), rules.minLength(3)]"
        variant="outlined"
      />

      <template v-else>{{ item.text }}</template>
    </td>

    <td>
      <template v-if="edit">
        <v-btn icon="mdi-undo" variant="text" @click="cancelEdit"></v-btn>
        <v-btn icon="mdi-check" variant="text" @click="submitEdit"></v-btn>
      </template>

      <template v-else>
        <v-btn icon="mdi-pencil" variant="text" @click="startEdit"></v-btn>
        <v-btn icon="mdi-delete" variant="text" @click="emit('delete')"></v-btn>
      </template>
    </td>
  </tr>
</template>

<script setup>
import { ref, useTemplateRef } from 'vue'
import { useRules } from 'vuetify'

const rules = useRules()

const props = defineProps({
  item: {
    type: Object,
  },
})

const emit = defineEmits(['update', 'delete'])

const textField = useTemplateRef('textField')

const edit = ref(false)
const model = ref('')

const startEdit = () => {
  model.value = props.item.text
  edit.value = true
}

const cancelEdit = () => {
  edit.value = false
}

const submitEdit = () => {
  if (!textField.value.isValid) return
  emit('update', model.value)
  edit.value = false
}
</script>
