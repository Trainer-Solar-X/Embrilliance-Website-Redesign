import { NavigationProvider } from "./components/AppRouter";
import { AppContent } from "./components/AppContent";

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}