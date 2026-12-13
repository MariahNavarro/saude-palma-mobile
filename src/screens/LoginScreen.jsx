import { useState } from 'react'
import { ScrollView, StyleSheet, Text } from 'react-native'
import { useAuth } from '../hooks/useAuth'
import { BotaoPrincipal, Campo } from '../components/Basicos'
import { cores, fonte } from '../theme'
import { fontes } from '../temaPwa'

export default function LoginScreen({ navigation, route }) {
  const { entrar } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erros, setErros] = useState({})
  const [erroGeral, setErroGeral] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function enviar() {
    const novos = {}
    if (!email.trim()) novos.email = 'Digite seu e-mail'
    else if (!/\S+@\S+\.\S+/.test(email)) novos.email = 'E-mail inválido'
    if (!senha) novos.senha = 'Digite sua senha'
    setErros(novos)
    setErroGeral('')
    if (Object.keys(novos).length) return
    setCarregando(true)
    try {
      await entrar(email.trim(), senha)
    } catch (err) {
      setErroGeral(err?.message || 'Não foi possível entrar. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={e.tela} keyboardShouldPersistTaps="handled">
      <Text style={e.saudacao}>Bem vindo(a)</Text>
      <Text style={e.titulo} accessibilityRole="header">Entrar</Text>
      <Text style={e.sub}>Digite seu email e sua senha para entrar</Text>
      {route.params?.cadastrado ? (
        <Text style={e.sucesso} accessibilityLiveRegion="polite">Conta criada! Entre com seu e-mail e senha.</Text>
      ) : null}
      <Campo rotulo="Email" value={email} onChangeText={setEmail} placeholder="Digite seu E-mail" keyboardType="email-address" autoCapitalize="none" autoComplete="email" erro={erros.email} />
      <Campo rotulo="Senha" value={senha} onChangeText={setSenha} placeholder="Digite a sua senha" secureTextEntry autoComplete="password" erro={erros.senha} />
      {erroGeral ? <Text style={e.erro} accessibilityRole="alert">{erroGeral}</Text> : null}
      <BotaoPrincipal titulo={carregando ? 'ENTRANDO...' : 'ENTRAR'} aoPressionar={enviar} carregando={carregando} />
      <Text style={e.rodape}>
        Não possui uma conta?{' '}
        <Text style={e.link} accessibilityRole="link" onPress={() => navigation.navigate('Cadastro')}>Criar conta</Text>
      </Text>
    </ScrollView>
  )
}

const e = StyleSheet.create({
  tela: { flexGrow: 1, paddingHorizontal: 27, paddingTop: 80, paddingBottom: 40, backgroundColor: cores.branco },
  saudacao: { fontSize: 26, fontFamily: fontes.baseNegrito, color: cores.verde, textAlign: 'center' },
  titulo: { fontSize: 26, fontFamily: fontes.baseNegrito, marginTop: 40 },
  sub: { fontSize: fonte.corpo, fontFamily: fontes.baseNegrito, color: cores.cinza, marginTop: 20, marginBottom: 40 },
  sucesso: { fontSize: fonte.corpo, fontFamily: fontes.baseSemi, color: cores.verdeEscuro, backgroundColor: cores.verdeClaro, borderRadius: 10, padding: 14, marginBottom: 20 },
  erro: { fontSize: fonte.corpo, fontFamily: fontes.base, color: cores.erro, textAlign: 'center', marginBottom: 16 },
  rodape: { fontSize: fonte.corpo, fontFamily: fontes.baseSemi, color: cores.cinza, textAlign: 'center', marginTop: 24 },
  link: { fontFamily: fontes.baseNegrito, color: cores.verdeEscuro },
})
