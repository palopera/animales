import { Image, Text, View } from "react-native";

export default function Animales() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f1f8e9", padding: 20 }}>
      
      <Text style={{
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        color: "#33691e",
        marginBottom: 20
      }}>
        🐶 Animales
      </Text>

      <View style={{ alignItems: "center" }}>
        <Text>Nombre: Perro</Text>
        <Text>Tipo: Mamífero</Text>
        <Text>Alimentación: Carnívoro</Text>

        <Image
          source={require("../assets/images/pngtree-golden-retriever-dog-pictures-png-image_15147078.png")}
          style={{ width: 220, height: 220, marginTop: 15, borderRadius: 15 }}
        />
      </View>

      <View style={{ alignItems: "center", marginTop: 30 }}>
        <Text>Nombre: Gato</Text>
        <Text>Tipo: Mamífero</Text>
        <Text>Alimentación: Carnívoro</Text>

        <Image
          source={require("../assets/images/orange-tabby-cat-sitting-png.png")}
          style={{ width: 220, height: 220, marginTop: 15, borderRadius: 15 }}
        />
      </View>

    </View>
  );
}