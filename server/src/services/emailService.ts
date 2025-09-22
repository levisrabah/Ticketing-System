import nodemailer from 'nodemailer';
import { config } from '../config';

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  auth: {
    user: config.smtp.user,
    pass: config.smtp.pass,
  },
});

export const sendTicketEmail = async (to: string, qrCode: string) => {
  await transporter.sendMail({
    from: config.emailFrom,
    to,
    subject: 'Your KUSDA Concert Ticket',
    html: `<p>Thank you for purchasing a ticket. Here is your QR code:</p><img src="${qrCode}" alt="QR Code" />`,
  });
};
