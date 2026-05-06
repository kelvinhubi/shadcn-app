import LoginPage from "@/components/page/LoginPage";
import UsersTable from "@/components/page/data";
import Layout from "@/components/page/Layout";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LoginPage />} />

          {/* You can add more routes here */}
          <Route path="/data" element={<UsersTable />} />
        </Routes>
      </Layout>
    </BrowserRouter>

  )
}
