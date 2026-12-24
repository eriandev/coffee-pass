// biome-ignore lint/correctness/useReactNativePlatformComponents: controlled conditional import
import { ToastAndroid } from 'react-native'

export function useToast() {
  const showToast = (message: string, { duration = ToastAndroid.SHORT } = {}) => {
    ToastAndroid.show(message, duration)
  }

  return { showToast }
}
