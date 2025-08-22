import Sidebar from './Sidebar';
import Quadros from './quadros';

function MainContent() {
  return (
    <main style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      <div style={{ flex: 2 }}>
        <Sidebar />
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Quadros />
      </div>
    </main>
  );
}
export default MainContent;
