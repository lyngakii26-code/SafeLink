import { Route, Routes } from 'react-router';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import PrototypePage from './pages/PrototypePage';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Team from './pages/Team';
import TeamMemberPage from './pages/TeamMemberPage';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} />
        <Route path="work/fixmyhood" element={<CaseStudy />} />
        <Route path="work/fixmyhood/prototype" element={<PrototypePage />} />
        <Route path="work/:slug" element={<ProjectDetail />} />
        <Route path="about" element={<About />} />
        <Route path="team" element={<Team />} />
        <Route path="team/:slug" element={<TeamMemberPage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
