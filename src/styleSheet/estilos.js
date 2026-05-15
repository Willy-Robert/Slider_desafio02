import {StyleSheet} from 'react-native';

export const estilos = StyleSheet.create({

  area_fundo: {
    flex: 1,
    backgroundColor: '#4ABFC8',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  area_cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  titulo_cabecalho: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  area_conteudo: {
    width: '100%',
    backgroundColor: '#4ABFC8',
    borderRadius: 14,
    padding: 16,
    alignItems: 'stretch',
  },
  titulo_conteudo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    color: '#333333',
    marginBottom: 10,
  },
  label_picker: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 4,
  },
  area_picker: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    marginBottom: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 44,
    color: '#333333',
  },
  area_medalha: {
    alignItems: 'center',
    marginVertical: 12,
  },
  img_medalha: {
    width: 80,
    height: 80,
  },
  label_nota: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 4,
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 10,
  },
  area_comentario: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    color: '#333333',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 14,
  },
  botao_avaliar: {
    backgroundColor: '#E74C3C',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  texto_botao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  area_resultado: {
    marginTop: 4,
  },
  texto_resultado: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 22,
  },

  area_rodape: {
    marginTop: 20,
    alignItems: 'center',
  },
  texto_rodape: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 20,
  },

});