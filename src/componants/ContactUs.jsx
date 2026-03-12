import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const ContactUs = () => {

  const onSubmit = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)
    formData.append('access_key', '0069eeb8-588c-449d-98e8-8d747da1c0d3')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        toast.success('Registration submitted successfully')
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
      id="contact-us"
      className="flex flex-col items-center gap-10 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 pt-32 dark:text-white"
    >

      <Title
        title="Register Your Interest"
        desc="Join the Institute of Digital Risk community and learn more about our training programs, research initiatives and industry collaborations."
      />

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className="grid sm:grid-cols-2 gap-6 max-w-2xl w-full bg-white/10 dark:bg-black/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-lg"
      >

        {/* Name */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Name
          </label>
          <div className="flex items-center gap-2 px-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
            <img src={assets.person_icon} alt="" className="w-5 h-5 opacity-70" />
            <input
              name="name"
              required
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Email
          </label>
          <div className="flex items-center gap-2 px-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800">
            <img src={assets.email_icon} alt="" className="w-5 h-5 opacity-70" />
            <input
              name="email"
              required
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label className="block mb-2 text-sm font-medium">
            Message
          </label>
          <textarea
            name="message"
            required
            rows={6}
            placeholder="Tell us about your interest in digital risk training"
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 resize-none"
          />
        </div>

        {/* Submit */}
        <div className="sm:col-span-2 flex justify-center">
          <button
            type="submit"
            className="flex items-center gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-transform"
          >
            Register Interest
            <img className="w-4" src={assets.arrow_icon} alt="" />
          </button>
        </div>

      </motion.form>

    </motion.div>
  )
}

export default ContactUs