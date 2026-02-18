'use client'

import { motion } from 'framer-motion'

export default function WhatsAppFloat() {
  // Replace with actual WhatsApp number
  const whatsappNumber = '91XXXXXXXXXX'
  const message = 'Hello! I would like to book an appointment at Smile Hub Family.'
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 0C7.164 0 0 7.164 0 16C0 18.828 0.78 21.456 2.124 23.712L0 32L8.568 29.928C10.74 31.152 13.284 31.86 16 31.86C24.836 31.86 32 24.696 32 15.86C32 7.024 24.836 0 16 0Z"
          fill="white"
        />
        <path
          d="M25.36 22.64C24.96 23.96 23.04 25.08 21.52 25.44C20.52 25.68 19.24 25.84 15.76 24.24C11.28 22.2 8.52 17.44 8.28 17.12C8.04 16.8 6.4 14.52 6.4 12.16C6.4 9.8 7.6 8.64 8.08 8.12C8.48 7.68 9.12 7.52 9.72 7.52C9.92 7.52 10.12 7.52 10.28 7.52C10.76 7.52 11.04 7.56 11.36 8.32C11.76 9.28 12.72 11.64 12.84 11.88C12.96 12.12 13.04 12.4 12.88 12.72C12.72 13.04 12.64 13.24 12.4 13.52C12.16 13.8 11.88 14.16 11.68 14.36C11.44 14.6 11.2 14.88 11.48 15.36C11.76 15.84 12.68 17.4 14.08 18.64C15.92 20.28 17.44 20.8 17.96 21.04C18.36 21.2 18.84 21.16 19.12 20.88C19.48 20.52 19.84 19.96 20.2 19.4C20.48 19 20.84 18.96 21.2 19.12C21.6 19.28 23.96 20.48 24.44 20.72C24.92 20.96 25.24 21.08 25.36 21.24C25.48 21.56 25.48 22.52 25.36 22.64Z"
          fill="#25D366"
        />
      </svg>
    </motion.a>
  )
}
