import { useAuth } from "@clerk/clerk-expo";
import { Redirect, Stack } from "expo-router";
import BottomNav from "../../components/TabsUnder";
import { View } from "react-native";

const TabsLayout = () => {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  if (!isSignedIn) return <Redirect href={"/(auth)/sign-in"} />;

  return (
    <View style={{ flex: 1 }}>
      {/* Screen content takes all remaining space */}
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
      </View>

      <BottomNav />
    </View>
  )
};
export default TabsLayout;