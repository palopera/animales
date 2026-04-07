import { Video } from "expo-av"; // Importa Video
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🌎 Mundo Animal</Text>
      <Text style={styles.subtitulo}>Explora animales y fauna</Text>

      {/* Video debajo de los títulos */}
      <Video
        source={require('../assets/images/202576-918431455_medium.mp4')} 
        style={styles.video}
        useNativeControls 
        resizeMode="contain" 
        isLooping 
      />

      <Pressable
        style={styles.boton}
        onPress={() => router.push("/animales")}
      >
        <Text style={styles.botonTexto}>🐶 Animales</Text>
      </Pressable>

      <Pressable
        style={styles.boton}
        onPress={() => router.push("/faunas")}
      >
        <Text style={styles.botonTexto}>🌿 Fauna</Text>
      </Pressable>
      
      <Pressable
  style={styles.boton}
  onPress={() => router.push("/personal")}
>
  <Text style={styles.botonTexto}>👩‍💻 Personal</Text>
</Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e8f5e9",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1b5e20",
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 16,
    color: "#388e3c",
    marginBottom: 20,
  },

  video: {
    width: "100%",
    height: 200,
    marginBottom: 30,
    borderRadius: 15,
  },

  boton: {
    backgroundColor: "#2e7d32",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 15,
    marginTop: 15,
    width: "80%",
    alignItems: "center",
  },

  botonTexto: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});