import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const MainLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        <Header />

        <main style={{ padding: "20px", background: "#f5f6fa", flex: 1 }}>
          {children}
        </main>

      </div>
    </div>
  );
};

export default MainLayout;