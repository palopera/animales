import { Image, Text, View } from "react-native";

export default function Personal() {
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#e3f2fd" }}>

      <Text style={{
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        color: "#0d47a1",
        marginBottom: 20
      }}>
        👩‍💻 Nuestro Equipo
      </Text>

      {/* Paula */}
      <View style={{
        backgroundColor: "white",
        padding: 15,
        borderRadius: 15,
        marginBottom: 20,
        alignItems: "center"
      }}>

        <Image
          source={require("../assets/images/woman.png")}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 10
          }}
        />

        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Paula Andrea Lopera Vargas
        </Text>
        <Text>Universidad: CESMAG</Text>
        <Text> Carrera: Ingenieria de Sistemas</Text>
      </View>

      {/* Jhonatan */}
      <View style={{
        backgroundColor: "white",
        padding: 15,
        borderRadius: 15,
        alignItems: "center"
      }}>

        <Image
          source={require("../assets/images/man.png")}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 10
          }}
        />

        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Jhonatan Alejandro Gómez Calvache
        </Text>
        <Text>Universidad: CESMAG</Text>
        <Text>Carrera: Ingenieria de Sistemas</Text>
      </View>

      {/* Descripción */}
      <Text style={{
        fontSize: 16,
        textAlign: "justify",
        marginTop: 20
      }}>
        Este proyecto fue desarrollado como parte de nuestro aprendizaje en desarrollo móvil con React Native,
        creamos una aplicación interactiva sobre animales y fauna, integrando imágenes y video para mejorar la experiencia del usuario.
      </Text>

    </View>
  );
}