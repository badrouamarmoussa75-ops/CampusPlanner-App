import { Stack } from 'expo-router';
// Définition 
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#00235C' }, headerTintColor: '#FFFFFF' }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="taches/[id]" options={{ title: 'Détail de la tâche' }} />
      <Stack.Screen name="taches/formulaire" options={{ title: 'Gestion Tâche' }} />
    </Stack>
  );
}