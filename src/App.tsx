import { BrowserRouter } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ModuleRoutes as M4ModuleRoutes } from './modules/m4-search/ModuleRoutes';
import { M4StateProvider } from './modules/m4-search/context/M4StateContext';

export default function App() {
  return (
    <BrowserRouter>
      <M4StateProvider>
        <AppShell>
          <M4ModuleRoutes />
        </AppShell>
      </M4StateProvider>
    </BrowserRouter>
  );
}
