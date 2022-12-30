import { EmailService } from "@/external/mail/EmailService"
import * as nodemailer from 'nodemailer'
import { TransportOptions } from "./TransportOptions"

export class NodemailerEmailService implements EmailService {
    async send (options: TransportOptions): Promise<void> {
        const transporter = nodemailer.createTransport({
          host: options.host,
          port: options.port,
          auth: {
            user: options.username,
            pass: options.password
          }
        })
        await transporter.sendMail({
          from: options.from,
          to: options.to,
          subject: options?.subject,
          text: options?.text,
          html: options?.html,
          attachments: options?.attachments
        })
    }
  }