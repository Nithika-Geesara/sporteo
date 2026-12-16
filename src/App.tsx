import { BrowserRouter } from 'react-router-dom';
import { ModuleRoutes as M2ModuleRoutes } from './modules/m2-coaching/ModuleRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <M2ModuleRoutes />
    </BrowserRouter>
  );
}
