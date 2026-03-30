import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body
    console.log('Contact form:', { name, email, message })
    // Add email service (Nodemailer, Resend, etc.) here
    res.status(200).json({ success: true, message: 'Received!' })
  } else {
    res.setHeader('Allow', ['POST'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}