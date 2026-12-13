import { useFonts } from 'expo-font'
import { DMSans_400Regular, DMSans_600SemiBold, DMSans_700Bold } from '@expo-google-fonts/dm-sans'
import { OpenSans_600SemiBold, OpenSans_700Bold } from '@expo-google-fonts/open-sans'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AuthProvider } from './src/context/AuthProvider'
import Navegacao from './src/navigation/Navegacao'

export default function App() {
  const [prontas, erroFonte] = useFonts({ DMSans_400Regular, DMSans_600SemiBold, DMSans_700Bold, OpenSans_600SemiBold, OpenSans_700Bold })
  if (!prontas && !erroFonte) return null

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" />
        <Navegacao />
      </AuthProvider>
    </SafeAreaProvider>
  )
}
