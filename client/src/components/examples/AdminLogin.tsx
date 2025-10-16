import AdminLogin from '../AdminLogin';
import { Toaster } from "@/components/ui/toaster";

export default function AdminLoginExample() {
  return (
    <>
      <AdminLogin onLoginSuccess={() => console.log('Login success')} />
      <Toaster />
    </>
  );
}
