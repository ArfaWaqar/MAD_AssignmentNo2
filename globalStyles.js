import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d2a5c",
    paddingHorizontal: 25,
    alignItems: "center",
    justifyContent: "flex-start",   // fixed (was center)
    paddingTop: 120,                // pushes content down
  },

  logo: {
    position: "absolute",
    top: 100,
    left: 20,
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },

  heroImage: {
    width: 150,         // reduced size
    height: 150,
    resizeMode: "contain",
    marginBottom: 20,
  },

  heading: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    alignSelf: "flex-start",
  },

  subText: {
    color: "#d9d9d9",
    fontSize: 16,
    marginBottom: 25,
    alignSelf: "flex-start",
  },

  input: {
    width: "100%",
    backgroundColor: "#d9d1c7",   // visible beige color
    padding: 15,
    borderRadius: 30,
    marginVertical: 10,
    color: "black",
  },

  label: {
    color: "white",
    fontSize: 16,
    marginTop: 10,
    marginBottom: 5,
    alignSelf: "flex-start",
  },

  button: {
    backgroundColor: "#d8c0a0",
    width: "90%",
    padding: 16,
    borderRadius: 30,
    alignItems: "center",
    marginVertical: 20,
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },

  text: {
    color: "white",
  },
});