import React, { useState } from 'react';
import {View, Text, TextInput, TouchableOpacity, Image} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import { estilos } from '../styleSheet/estilos';

function Conteudo(){

  let img_medalha = require('../img/medalha.png');
  let filmes      = ['Matrix', 'Vingadores', 'Batman', 'Avatar'];

  let [nome,       setNome]       = useState('');
  let [filme,      setFilme]      = useState('Matrix');
  let [nota,       setNota]       = useState(5.0);
  let [comentario, setComentario] = useState('');
  let [resultado,  setResultado]  = useState(null);

  function defaultSlider(value){
    setNota(value);
  }

  function avaliar(){
    setResultado({
      nome:       nome,
      filme:      filme,
      nota:       nota.toFixed(1),
      comentario: comentario,
    });
  }

  return(
    <View style={estilos.area_conteudo}>

      <TextInput
        style={estilos.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={estilos.label_picker}>Escolha o filme:</Text>
      <View style={estilos.area_picker}>
        <Picker
          style={estilos.picker}
          selectedValue={filme}
          onValueChange={(itemValue) => setFilme(itemValue)}
        >
          {filmes.map((f) => (
            <Picker.Item key={f} label={f} value={f} />
          ))}
        </Picker>
      </View>

      <View style={estilos.area_medalha}>
        <Image source={img_medalha} style={estilos.img_medalha} />
      </View>

      <Text style={estilos.label_nota}>Nota: {nota.toFixed(1)}</Text>
      <Slider
        style={estilos.slider}
        minimumValue={0}
        maximumValue={10}
        step={0.1}
        value={nota}
        minimumTrackTintColor="#009688"
        maximumTrackTintColor="#cccccc"
        thumbTintColor="#009688"
        onValueChange={(value) => defaultSlider(value)}
      />

      <TextInput
        style={estilos.area_comentario}
        placeholder="Comentário"
        value={comentario}
        onChangeText={setComentario}
        multiline={true}
        numberOfLines={3}
      />

      <TouchableOpacity style={estilos.botao_avaliar} onPress={() => avaliar()}>
        <Text style={estilos.texto_botao}>Avaliar</Text>
      </TouchableOpacity>

      {resultado && (
        <View style={estilos.area_resultado}>
          <Text style={estilos.texto_resultado}>Nome: {resultado.nome}</Text>
          <Text style={estilos.texto_resultado}>Filme: {resultado.filme}</Text>
          <Text style={estilos.texto_resultado}>Nota: {resultado.nota}</Text>
          <Text style={estilos.texto_resultado}>Comentário: {resultado.comentario}</Text>
        </View>
      )}

    </View>
  );
}

export default Conteudo;