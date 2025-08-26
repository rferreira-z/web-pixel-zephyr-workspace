import * as React from 'react';
import { Route, Routes } from 'react-router-dom';
import CenterLayout from './layout/CenterLayout';
import '../styles.css';

const Statics = React.lazy(() => import('statics/Module'));
const Pixels = React.lazy(() => import('pixels/Module'));
const Transactions = React.lazy(() => import('transactions/Module'));

export function App() {
  return (
    <React.Suspense fallback={null}>
      <Routes>
        <Route
          path="/"
          element={
            <CenterLayout>
              <Pixels />
            </CenterLayout>
          }
        />
        <Route
          path="/about"
          element={
            <CenterLayout>
              <Statics />
            </CenterLayout>
          }
        />
        <Route
          path="/pixels"
          element={
            <CenterLayout>
              <Pixels />
            </CenterLayout>
          }
        />
        <Route
          path="/transactions"
          element={
            <CenterLayout>
              <Transactions />
            </CenterLayout>
          }
        />
      </Routes>
    </React.Suspense>
  );
}

export default App;
