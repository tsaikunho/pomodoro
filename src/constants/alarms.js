// 全部是本專案自行合成的音效 (原創或公版旋律)
import fileBird from '@/assets/bird.wav'
import fileCathedralBell from '@/assets/cathedral-bell.wav'
import fileChime from '@/assets/chime.wav'
import fileChurchBell from '@/assets/church-bell.wav'
import fileDigital from '@/assets/digital.wav'
import fileEdm from '@/assets/edm.wav'
import fileHarp from '@/assets/harp.wav'
import fileMusicBox from '@/assets/music-box.wav'
import filePhone8bit from '@/assets/phone-8bit.wav'
import filePhoneMarimba from '@/assets/phone-marimba.wav'
import filePhoneRadar from '@/assets/phone-radar.wav'
import filePhoneMessage from '@/assets/phone-message.wav'
import fileSchoolBell from '@/assets/school-bell.wav'

export const ALARMS = [
  { id: 3, name: '花園風鈴', file: fileChime },
  { id: 4, name: '童話音樂盒', file: fileMusicBox },
  { id: 5, name: '精靈豎琴', file: fileHarp },
  { id: 6, name: '城堡鐘聲', file: fileChurchBell },
  { id: 7, name: '小鳥啾啾', file: fileBird },
  { id: 8, name: '電子嗶聲', file: fileDigital },
  { id: 10, name: '學校放學鐘聲', file: fileSchoolBell },
  { id: 11, name: '教堂鐘聲', file: fileCathedralBell },
  { id: 12, name: '電音節拍', file: fileEdm },
  { id: 14, name: '手機和弦鈴聲', file: filePhone8bit },
  { id: 15, name: '手機木琴', file: filePhoneMarimba },
  { id: 16, name: '手機雷達', file: filePhoneRadar },
  { id: 17, name: '訊息叮咚', file: filePhoneMessage },
]
