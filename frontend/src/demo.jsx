import { createRoot } from 'react-dom/client';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ClassManagement from './pages/ClassManagement';
import './index.css';

const session = {
  title: 'Jazz Foundations', style: 'Jazz', instructor: 'Sam Lee',
  schedule: 'Tuesdays · 18:00', duration: 60, level: 'Beginner'
};
const roster = ['Asha Sen', 'Mira Ray', 'Leo Das', 'Kai Shah'].map((name, i) => ({
  studentId: String(i), name, email: name.split(' ')[0].toLowerCase() + '@example.org',
  status: i < 2 ? 'present' : 'absent', notes: ''
}));

// Keep demo data in this tab. Never modify the shared Axios client or login state.
const demoClient = {
  async get(path) {
    if (path === '/classes/demo') return { data: { data: session } };
    if (path === '/attendance/class/demo/today') {
      return { data: { data: structuredClone(roster) } };
    }
    throw new Error('Unknown demo route');
  },
  async post(path, { studentId, status, notes }) {
    const row = roster.find(student => student.studentId === studentId);
    if (path !== '/attendance/mark' || !row) throw new Error('Unknown demo record');
    Object.assign(row, { status, notes });
  }
};

createRoot(document.getElementById('root')).render(
  <MemoryRouter initialEntries={['/class/demo/manage']}>
    <Routes>
      <Route path="/class/:id/manage" element={<ClassManagement demo client={demoClient} />} />
    </Routes>
  </MemoryRouter>
);