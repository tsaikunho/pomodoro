import { createVuetify } from 'vuetify'
import { zhHant } from 'vuetify/locale'

import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

export default createVuetify({
	theme: {
		defaultTheme: 'fantasyGarden',

		themes: {
			fantasyGarden: {
				dark: false,

				colors: {
					background: '#F3F9EC',
					surface: '#FFFFFF',

					primary: '#478C2D',
					secondary: '#F4C95D',
					accent: '#F49A9A',

					success: '#83BD78',
					info: '#8CCBE8',
					warning: '#F4C95D',
					error: '#E98282',

					'on-background': '#38533C',
					'on-surface': '#38533C',
					'on-primary': '#FFFFFF',
					'on-secondary': '#594A24',
				},
			},
		},
	},

	locale: {
		locale: 'zhHant',
		messages: { zhHant },
	},
})
