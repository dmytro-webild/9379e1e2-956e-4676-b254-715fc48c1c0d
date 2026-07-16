import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BlogPostDetailPage from './pages/BlogPostDetailPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
      </Route>
          <Route path="/posts/:slug" element={<BlogPostDetailPage />} />
    </Routes>
  );
}
