import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const ContactUs = () => {
    const onSubmit = async (event) => {
        event.preventDefault() // Prevent page reload

        const formData = new FormData(event.target)
        formData.append("access_key", "0069eeb8-588c-449d-98e8-8d747da1c0d3")

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            })

            const data = await response.json()

            if (data.success) {
                toast.success("Form Submitted Successfully")
                event.target.reset()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <motion.div
            initial="visible"
            whileInView="visible"
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true }}

            id='contact-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 pt-32 dark:text-white'>
            <Title title='Reach out to us' desc="From strategy to execution, we craft digital solutions that move your business forward." />

            <motion.form
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}


                onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
                {/* Name */}
                <div>
                    <label className='mb-2 text-sm font-medium flex flex-col'>
                        Your Name
                        <div className='flex items-center gap-2 pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                            <img src={assets.person_icon} alt="Person Icon" />
                            <input name='name' required type="text" placeholder='Enter Your Name' className='w-full p-3 text-sm outline-none bg-transparent' />
                        </div>
                    </label>
                </div>

                {/* Email */}
                <div>
                    <label className='mb-2 text-sm font-medium flex flex-col'>
                        Email Id
                        <div className='flex items-center gap-2 pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                            <img src={assets.email_icon} alt="Email Icon" />
                            <input name='email' required type="email" placeholder='Enter Your Email' className='w-full p-3 text-sm outline-none bg-transparent' />
                        </div>
                    </label>
                </div>

                {/* Message */}
                <div className='sm:col-span-2'>
                    <label className='mb-2 text-sm font-medium flex flex-col'>
                        Message
                        <textarea name='message' required rows={8} placeholder='Enter your message' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent' />
                    </label>
                </div>

                {/* Submit */}
                <button type='submit' className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all'>
                    Submit <img className='w-4' src={assets.arrow_icon} alt="Arrow Icon" />
                </button>
            </motion.form>
        </motion.div>
    )
}

export default ContactUs
