import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NewHabitPage from './pages/NewHabitPage.tsx';
import Layout from "./layouts/Layout.tsx";
import TestPage from "./pages/TestPage.tsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout>
            <HomePage />
          </Layout>
        } />
        <Route path="/new" element={
          <Layout>
            <NewHabitPage />
          </Layout>
        } />
        <Route path="/test" element={
          <Layout>
            <TestPage />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
