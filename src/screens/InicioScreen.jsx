import { useCallback, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { useAuth } from '../hooks/useAuth'
import { listarConsultasComDetalhes } from '../services/agendamentoService'
import { buscarPerfilPaciente } from '../services/gestaoService'
import { Estado } from '../components/Basicos'
import { enderecoClinica, iniciais, partesData } from '../utils/datas'
import { cores, fonte, raio } from '../theme'
import { SafeAreaView } from 'react-native-safe-area-context'
import Icone from '../components/Icone'
import { cores as pwa, fontes, sombra } from '../temaPwa'

export default function InicioScreen({ navigation }) {
  const { usuario } = useAuth()
  const [nome, setNome] = useState('')
  const [consulta, setConsulta] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)

  useFocusEffect(
    useCallback(() => {
      let ativa = true
      setCarregando(true)
      setErro('')
      buscarPerfilPaciente()
        .then((p) => ativa && p?.nome && setNome(p.nome.trim()))
        .catch(() => {})
      listarConsultasComDetalhes()
        .then((lista) => {
          const agora = Date.now()
          const prox = lista
            .filter((c) => c.status === 'CONFIRMADO' && new Date(c.inicio).getTime() > agora)
            .sort((a, b) => new Date(a.inicio) - new Date(b.inicio))[0]
          if (ativa) setConsulta(prox || null)
        })
        .catch((err) => ativa && setErro(err.message))
        .finally(() => ativa && setCarregando(false))
      return () => { ativa = false }
    }, [tentativa])
  )

  const exibicao = nome || usuario?.nome || 'Paciente'
  const dois = exibicao.trim().split(/\s+/).slice(0, 2).join(' ')

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: cores.branco }}>
    <ScrollView contentContainerStyle={e.tela}>
      <View style={e.topo}>
        <View style={e.avatar}><Text style={e.avatarTxt}>{iniciais(exibicao)}</Text></View>
        <View>
          <Text style={e.bemvindo}>Bem vindo</Text>
          <Text style={e.nome} accessibilityRole="header">{dois}</Text>
        </View>
      </View>

      <Pressable style={e.busca} accessibilityRole="button" onPress={() => navigation.navigate('Buscar')}>
        <Icone nome="lupa" cor={pwa.cinzaTexto} />
        <Text style={e.buscaTxt} numberOfLines={1}>Procurar clínica ou especialidade</Text>
      </Pressable>

      <View style={e.atalhos}>
        {[
          ['prancheta', 'Marcar\nConsulta', 'Especialidade'],
          ['hospital', 'Minhas\nConsultas', 'Consultas'],
        ].map(([icone, rotulo, rota]) => (
          <Pressable key={rota} style={e.atalho} accessibilityRole="button" onPress={() => navigation.navigate(rota)}>
            <Icone nome={icone} cor={cores.branco} tamanho={56} />
            <Text style={e.atalhoTxt}>{rotulo}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={e.triagem} accessibilityRole="button" onPress={() => navigation.navigate('Triagem')}>
        <Text style={e.triagemTitulo}>Pré-triagem</Text>
        <Text style={e.triagemSub}>Descreva seus sintomas para receber orientação inicial</Text>
      </Pressable>

      <Text style={e.secao} accessibilityRole="header">Sua próxima consulta</Text>
      <Estado carregando={carregando} erro={erro} aoTentar={() => setTentativa((t) => t + 1)} texto="Carregando sua próxima consulta..." />
      {!carregando && !erro && !consulta ? <Text style={e.vazio}>Você ainda não tem consultas marcadas.</Text> : null}
      {consulta ? (
        <View style={e.cartao}>
          <Text style={e.status}>CONFIRMADA</Text>
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <View style={e.data}>
              <Text style={e.dataMes}>{partesData(consulta.inicio).mes}</Text>
              <Text style={e.dataDia}>{partesData(consulta.inicio).dia}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={e.medico}>{consulta.profissional?.nome || 'Profissional não informado'}</Text>
              <Text style={e.txt}>{consulta.especialidade?.nome || 'Especialidade não informada'}</Text>
              <Text style={e.txt}>{partesData(consulta.inicio).hora}</Text>
              <Text style={e.txt}>{consulta.clinica?.nome || 'Unidade não informada'}</Text>
              <Text style={e.txt}>{enderecoClinica(consulta.clinica) || 'Endereço não informado'}</Text>
            </View>
          </View>
        </View>
      ) : null}
    </ScrollView>
    </SafeAreaView>
  )
}

const e = StyleSheet.create({
  tela: { paddingHorizontal: 27, paddingVertical: 24, flexGrow: 1 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 24 },
  avatar: { width: 67, height: 67, borderRadius: 34, backgroundColor: cores.verdeClaro, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: cores.verdeEscuro, fontSize: 24, fontFamily: fontes.tituloNegrito },
  bemvindo: { fontSize: 17, color: pwa.cinzaSaudacao, fontFamily: fontes.tituloNegrito },
  nome: { fontSize: 24, fontFamily: fontes.titulo, color: cores.preto },
  busca: { height: 60, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, borderRadius: raio, backgroundColor: pwa.campoFundo, marginBottom: 24 },
  buscaTxt: { flex: 1, fontSize: fonte.corpo, fontFamily: fontes.baseSemi, color: pwa.cinzaTexto },
  atalhos: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  atalho: { ...sombra, flex: 1, minHeight: 170, gap: 14, padding: 12, backgroundColor: cores.verde, borderRadius: raio, alignItems: 'center', justifyContent: 'center' },
  atalhoTxt: { fontSize: 22, lineHeight: 26, fontFamily: fontes.baseNegrito, color: cores.branco, textAlign: 'center' },
  triagem: { minHeight: 117, paddingHorizontal: 28, paddingVertical: 24, borderRadius: raio, backgroundColor: pwa.verdeTriagem, marginBottom: 24 },
  triagemTitulo: { fontSize: 26, fontFamily: fontes.baseNegrito, color: cores.branco },
  triagemSub: { fontSize: 16, marginTop: 8, maxWidth: 220, fontFamily: fontes.titulo, color: cores.branco },
  secao: { alignSelf: 'flex-start', fontSize: 20, fontFamily: fontes.tituloNegrito, borderBottomWidth: 3, borderBottomColor: pwa.azulSublinhado, paddingBottom: 8, marginBottom: 20 },
  vazio: { fontSize: fonte.corpo, fontFamily: fontes.base, color: pwa.cinzaTexto },
  cartao: { ...sombra, backgroundColor: cores.branco, borderLeftWidth: 20, borderLeftColor: pwa.bordaConsulta, borderRadius: 14, padding: 18 },
  status: { alignSelf: 'flex-end', backgroundColor: '#dcfce7', color: '#166534', fontFamily: fontes.tituloNegrito, fontSize: 13, paddingHorizontal: 12, paddingVertical: 3, borderRadius: 14, marginBottom: 8 },
  data: { minWidth: 56, alignItems: 'center' },
  dataMes: { fontSize: 20, fontFamily: fontes.tituloNegrito, color: cores.verdeEscuro },
  dataDia: { fontSize: 28, fontFamily: fontes.tituloNegrito },
  medico: { fontSize: 20, fontFamily: fontes.tituloNegrito },
  txt: { fontSize: 16, fontFamily: fontes.base, color: pwa.azulTexto },
})
