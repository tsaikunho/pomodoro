/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
import { zhHant } from 'vuetify/locale'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'fairyTale',
    themes: {
      // 童話夜晚配色
      fairyTale: {
        dark: true,
        colors: {
          background: '#1E1B4B',
          surface: '#2A2663',
          primary: '#E5484D',
          secondary: '#FFD66B',
          'on-background': '#FFF6E0',
          'on-surface': '#FFF6E0',
          'on-primary': '#FFFFFF',
          'on-secondary': '#1E1B4B',
        },
      },
    },
  },
  locale: {
    locale: 'zhHant',
    messages: { zhHant },
  },
})
