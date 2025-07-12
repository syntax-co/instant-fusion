import { useAppContext } from "@/context/app-context";
import WaveForm from "./loaders/waveform";
import { useEffect } from "react";
import { useState } from "react";
import sendToTheGiver from "@/helper-functions/contact-giver";
import { useRouter } from "next/router";


const UserCheck = ({children}) => {

    const {user,isLoading,changePage} = useAppContext()
    const [dislay,setDisplay] = useState(false)


    



    useEffect(() => {
        
        if (!isLoading) {
            if (!user) {
                setTimeout(() => {
                    changePage('/api/auth/login')
                }, 2000);
            } else {
                setTimeout(() => {
                    setDisplay(true)
                }, 2000);
            }
        }

    }, [user,isLoading]);

    return (
        dislay?
        <>
        {children}
        </>:
        <WaveForm />
    );
}
 
export default UserCheck;
