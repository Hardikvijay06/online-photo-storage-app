import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import PhotoGrid from "@/components/PhotoGrid";

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar />
        
        {/* Main Content Area */}
        <section style={{ 
          flex: 1, 
          marginLeft: '280px', // Matches Sidebar width
          padding: '2rem 1rem',
          minHeight: 'calc(100vh - 70px)',
          overflowY: 'auto'
        }}>
          <PhotoGrid />
        </section>
      </div>
    </main>
  );
}
