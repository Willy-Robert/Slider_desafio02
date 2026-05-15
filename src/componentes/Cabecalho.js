import React from "react";
import {View, Text} from 'react-native';
import { estilos } from "../styleSheet/estilos";

function Cabecalho(){
  let titulo = "Avaliação de Filmes";

  return(
    <View style={estilos.area_cabecalho}>
      <Text style={estilos.titulo_cabecalho}>{titulo}</Text>
    </View>
  );
}

export default Cabecalho;
