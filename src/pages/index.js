
import Dashboard from "@/components/dashboard";
import { useRouter } from "next/router";


export default function Home() {
  const router = useRouter()


  return (
    <div className='w-screen h-screen
    flex items-center justify-center'
    >

      <Dashboard />

    </div>
  );
}
