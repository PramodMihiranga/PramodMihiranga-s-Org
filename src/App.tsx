import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Header } from './components/Header';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Admin } from './components/Admin';
import { ProfileProvider } from './context/ProfileContext';

function ProfileView() {
  return (
    <div className="max-w-3xl mx-auto w-full flex flex-col items-center">
      <Header />
      <main className="w-full mt-12 flex flex-col gap-16">
        <About />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Education />
          <Skills />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <div className="bg-[#0a0a0a] text-[#ededed] min-h-screen font-sans flex flex-col selection:bg-white selection:text-black">
          <div className="relative z-10 w-full flex-1 flex flex-col p-6 md:p-12">
            <Routes>
              <Route path="/" element={<ProfileView />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
            
            <footer className="mt-20 py-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 max-w-3xl mx-auto w-full gap-4">
              <div className="flex gap-6">
                <span>Status: Online</span>
                <Link to="/admin" className="hover:text-white transition-colors cursor-pointer">Admin Login</Link>
              </div>
              <div>© {new Date().getFullYear()} Profile.</div>
            </footer>
          </div>
        </div>
      </BrowserRouter>
    </ProfileProvider>
  );
}
