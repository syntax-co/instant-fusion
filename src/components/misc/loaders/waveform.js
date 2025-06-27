
import { motion } from 'framer-motion';
import { Waveform } from 'ldrs/react'
import 'ldrs/react/Waveform.css'

// Default values shown



const WaveForm = () => {
    

    return (
        <motion.div className='w-full h-[92vh]
        flex items-center justify-center
        '
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        >

            <Waveform className=''
            size="70"
            stroke="3.5"
            speed="1.5"
            color='white'
            />

        </motion.div>
    );
}
 
export default WaveForm;