import UpdateModal from "@/src/components/UpdateModal";
import { ThemeProvider, useTheme } from "@/src/context/ThemeContext";
import { COLORS, FONT_SIZE, Styles } from "@/src/constants/theme";
import { useStyles } from "@/src/hooks/useStyles";
import { Feather } from "@expo/vector-icons";
import * as Audio from "expo-audio";
import { useFonts } from "expo-font";
import { usePermissions } from "expo-media-library";
import { createPermissionHook } from "expo-modules-core";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Host, LoadingIndicator } from "@expo/ui/jetpack-compose";
import { useEffect } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaProvider
} from "react-native-safe-area-context";


// Keep the native splash only until the first React frame is mounted.
// Do not tie startup to font loading or local permission queries.
void SplashScreen.preventAutoHideAsync().catch(() => {});

const useMicrophonePermissions = createPermissionHook({
  getMethod: Audio.getRecordingPermissionsAsync,
  requestMethod: Audio.requestRecordingPermissionsAsync,
});

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}

function RootLayoutContent() {
  const { colorScheme } = useTheme();
  const [mediaPermissionResponse, requestMediaPermission] = usePermissions();
  const [micPermissionResponse, requestMicPermission] = useMicrophonePermissions();

  // Load the icon font in the background; it must not block first launch.
  useFonts({ ...Feather.font });
  const styles = useStyles(makeStyles);

  // Show the app shell as soon as React mounts. Fonts and permissions can finish later.
  useEffect(() => {
    void SplashScreen.hideAsync().catch(() => {});
  }, []);

  // Handle Permissions
  if (!mediaPermissionResponse || !micPermissionResponse) {
    // Permission response is still loading
    return (
      <View style={[Styles.container, styles.centered]}>
        <Host matchContents colorScheme={colorScheme}>
          <LoadingIndicator color={COLORS.primary} />
        </Host>
      </View>
    );
  }

  const allPermissionsGranted = mediaPermissionResponse.granted && micPermissionResponse.granted;

  if (!allPermissionsGranted) {
    const handleRequestPermissions = async () => {
      if (!mediaPermissionResponse.granted) {
        await requestMediaPermission();
      }
      if (!micPermissionResponse.granted) {
        await requestMicPermission();
      }
    };

    return (
      <View style={[Styles.container, styles.centered]}>
        <Feather
          name="shield-off"
          size={64}
          color={COLORS.error}
          style={{ marginBottom: 20 }}
        />
        <Text style={styles.permissionTitle}>Permissions Required</Text>
        <Text style={styles.permissionSubtitle}>
          DeepDenoiser needs access to your media library to import and save
          audio files, and microphone access for voice recording and real-time denoising.
        </Text>
        <TouchableOpacity style={Styles.button} onPress={handleRequestPermissions}>
          <Text style={Styles.buttonText}>Grant Permissions</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>

        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="processing" />
      </Stack>
      <UpdateModal />
    </SafeAreaProvider>
  );
}

const makeStyles = () => StyleSheet.create({
  centered: {
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  permissionTitle: {
    fontSize: FONT_SIZE.heading,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 10,
    textAlign: "center",
  },
  permissionSubtitle: {
    fontSize: FONT_SIZE.body,
    color: COLORS.subtext,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
});
