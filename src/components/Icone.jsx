import Svg, { Path } from 'react-native-svg'

const circulo = 'M12 3a9 9 0 100 18 9 9 0 000-18z'
const d = {
  inicio: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  consultas: circulo + 'M12 7v5l3 2',
  perfil: circulo + 'M12 7a3 3 0 100 6 3 3 0 000-6zM6.5 18.5c1.5-2.5 3.5-3.5 5.5-3.5s4 1 5.5 3.5',
  prancheta: 'M9 3h6v3H9zM8 5H5v15h14V5h-3M9 11h6M9 15h4',
  hospital: 'M4 21V9l8-6 8 6v12M2 21h20M12 10v6M9 13h6',
  lupa: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',
}

export default function Icone({ nome, tamanho = 24, cor = '#000' }) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d={d[nome]} />
    </Svg>
  )
}
