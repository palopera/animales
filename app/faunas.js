import { Image, Text, View } from "react-native";

export default function Faunas() {
  return (
    <View style={{ flex: 1, backgroundColor: "#e0f2f1", padding: 20 }}>
      
      <Text style={{
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        color: "#004d40",
        marginBottom: 20
      }}>
        🌿 Fauna
      </Text>

      <View style={{ alignItems: "center" }}>
        <Text>Nombre: León</Text>
        <Text>Hábitat: Sabana</Text>
        <Text>Dieta: Carnívoro</Text>

        <Image
          source={require("../assets/images/lion-animal-isolated-png.png")}
          style={{ width: 220, height: 220, marginTop: 15, borderRadius: 15 }}
        />
      </View>

      <View style={{ alignItems: "center", marginTop: 30 }}>
        <Text>Nombre: Elefante</Text>
        <Text>Hábitat: Selva / Sabana</Text>
        <Text>Dieta: Herbívoro</Text>

        <Image
          source={require("../assets/images/straight-face-of-elephant-on-transparent-background-png.png")}
          style={{ width: 220, height: 220, marginTop: 15, borderRadius: 15 }}
        />
      </View>

    </View>
  );
}