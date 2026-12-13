import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ActivityIndicator, Text, View } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useAuth } from '../hooks/useAuth'
import LoginScreen from '../screens/LoginScreen'
import CadastroScreen from '../screens/CadastroScreen'
import InicioScreen from '../screens/InicioScreen'
import ConsultasScreen from '../screens/ConsultasScreen'
import PerfilScreen from '../screens/PerfilScreen'
import { EscolherEspecialidadeScreen, EscolherUnidadeScreen } from '../screens/EscolhaScreens'
import HorarioScreen from '../screens/HorarioScreen'
import ConfirmacaoScreen from '../screens/ConfirmacaoScreen'
import TriagemScreen from '../screens/TriagemScreen'
import BuscarScreen from '../screens/BuscarScreen'
import Icone from '../components/Icone'
import { fontes } from '../temaPwa'
import { cores, fonte } from '../theme'

const Stack = createNativeStackNavigator()
const Tabs = createBottomTabNavigator()
const opcoesCab = { headerStyle: { backgroundColor: cores.verde }, headerTintColor: cores.branco, headerTitleAlign: 'center', headerTitleStyle: { fontFamily: fontes.titulo, fontSize: 22 }, headerBackTitle: 'Voltar' }

function FluxoInicio() {
  return (
    <Stack.Navigator screenOptions={opcoesCab}>
      <Stack.Screen name="InicioHome" component={InicioScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Especialidade" component={EscolherEspecialidadeScreen} options={{ title: 'Especialidade' }} />
      <Stack.Screen name="Unidade" component={EscolherUnidadeScreen} options={{ title: 'Unidade' }} />
      <Stack.Screen name="Horario" component={HorarioScreen} options={{ title: 'Data e horário' }} />
      <Stack.Screen name="Confirmacao" component={ConfirmacaoScreen} options={{ title: 'Confirmação', headerBackVisible: false }} />
      <Stack.Screen name="Buscar" component={BuscarScreen} options={{ title: 'Buscar' }} />
      <Stack.Screen name="Triagem" component={TriagemScreen} options={{ title: 'Triagem com IA' }} />
    </Stack.Navigator>
  )
}

const icone = (nome) => ({ color }) => <Icone nome={nome} cor={color} tamanho={32} />

function AbasPaciente() {
  const { bottom } = useSafeAreaInsets()
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.verdeEscuro,
        tabBarInactiveTintColor: cores.preto,
        tabBarActiveBackgroundColor: cores.verdeClaro,
        tabBarLabelStyle: { fontSize: 14, fontFamily: fontes.baseSemi },
        tabBarItemStyle: { borderRadius: 20, marginHorizontal: 6, overflow: 'hidden' },
        tabBarStyle: { height: 76 + bottom, paddingBottom: bottom + 4, paddingTop: 4 },
      }}
    >
      <Tabs.Screen name="Inicio" component={FluxoInicio} options={{ title: 'Início', tabBarIcon: icone('inicio') }} />
      <Tabs.Screen name="Consultas" component={ConsultasScreen} options={{ tabBarIcon: icone('consultas') }} />
      <Tabs.Screen name="Perfil" component={PerfilScreen} options={{ tabBarIcon: icone('perfil') }} />
    </Tabs.Navigator>
  )
}

function NaoSuportado() {
  const { usuario, sair } = useAuth()
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 28 }}>
      <Text style={{ fontSize: fonte.corpo, marginBottom: 16 }}>
        O perfil {usuario?.tipoUsuario} é atendido pela versão web. O aplicativo é voltado ao paciente.
      </Text>
      <Text onPress={sair} style={{ fontSize: fonte.corpo, color: cores.verde, fontWeight: '700' }}>Sair</Text>
    </View>
  )
}

export default function Navegacao() {
  const { usuario, carregando } = useAuth()
  if (carregando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: cores.branco }}>
        <ActivityIndicator size="large" color={cores.verde} />
      </View>
    )
  }
  return (
    <NavigationContainer>
      {usuario ? (
        usuario.tipoUsuario === 'PACIENTE' ? <AbasPaciente /> : <NaoSuportado />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ headerShown: true, title: 'Criar conta', ...opcoesCab }} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  )
}
