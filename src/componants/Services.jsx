import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from 'motion/react'

const Services = () => {

    const serviceData = [
        {
            title: "Academy",
            description: "Industry-led training and bootcamps that prepare students and professionals for digital, cyber and AI risk roles.",
            icon: assets.ads_icon,
        },
        {
            title: "Innovation & Incubation",
            description: "Developing new digital risk models, AI governance frameworks and innovative approaches to emerging technology risks.",
            icon: assets.marketing_icon,
        },
        {
            title: "Advisory Services",
            description: "Helping organisations implement industry frameworks such as NIST, ISO 27001 and NIS2 for strong cyber resilience.",
            icon: assets.content_icon,
        },
        {
            title: "Talent Deployment",
            description: "Connecting trained digital risk professionals with organisations operating in regulated and high-consequence environments.",
            icon: assets.social_icon,
        },
    ]

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren:0.2 }}
            viewport={{ once: true }}
            className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
            id="services"
        >

            <img
                src={assets.bgImage2}
                className="absolute -top-110 -left-70 -z-1 dark:hidden"
                alt=""
            />

            <Title
                title="Our Model"
                desc="IDR combines training, innovation and advisory services to develop the next generation of digital risk professionals."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {serviceData.map((service, index) => (
                    <ServiceCard key={index} service={service} index={index} />
                ))}
            </div>

        </motion.div>
    )
}

export default Services