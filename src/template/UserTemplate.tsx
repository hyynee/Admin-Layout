import Footer from '@/components/footer/Footer'
import HeaderUser from '@/components/HeaderUser/HeaderUser'
import { motion } from 'framer-motion'
import { Outlet } from 'react-router-dom'
const UserTemplate = () => {
    return (
        <>
            <HeaderUser />
            <div>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <Outlet></Outlet>
                </motion.div>
            </div>
            <Footer></Footer>
            {/* <BacktoTop></BacktoTop> */}
        </>
    )
}

export default UserTemplate