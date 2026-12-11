import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <SQLiteProvider
      databaseName="return-the-favor.db"
      onInit={async (db) => {
        await db.execAsync('PRAGMA foreign_keys = ON');
      }}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StatusBar style="auto" />
    </SQLiteProvider>
  );
}
