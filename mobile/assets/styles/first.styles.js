import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

const { height } = Dimensions.get("window");

export const firstStyles = StyleSheet.create({
    imageContainer: {
    height: height * 0.55,
    marginBottom: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    borderRadius:20,
    width: 350,
    height: 300,
  },

   container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  title: {
    fontSize: 35,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 30,
    marginTop: -55,
  },

   subtitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
    textAlign: "center",
    marginBottom: 70,
  },

   SignUpButton: {
    backgroundColor: COLORS.white,
    color: "black",
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: -5,
    marginBottom: 30,
    marginLeft: 10,
  },

  SignInButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: -5,
    marginBottom: 30,
    marginRight: 10,
  },

  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.white,
    textAlign: "center",
  },
})