import { AppProvider } from "@/context/app-context";
import "@/styles/globals.css";
import {UserProvider} from '@auth0/nextjs-auth0/client'


export default function App({ Component, pageProps }) {
  return(
    <UserProvider>
    <AppProvider>
      <Component {...pageProps} />
    </AppProvider>
    </UserProvider>
  );
}
