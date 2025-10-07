import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import nodemailer from 'nodemailer'
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { SendMailDto } from "./dto/send-mail.dto";

@Injectable()
export class EmailService {
  constructor(private readonly configService: ConfigService) {}
  getEmailTrasporter() {
    const transporter = nodemailer.createTransport({
      host: this.configService.get<string>('EMAIL_HOST'),
      port: this.configService.get<number>('EMAIL_PORT'),
      secure: false,
      auth: {
        user: this.configService.get<number>('EMAIL_USER'),
        pass: this.configService.get<number>('EMAIL_PASS')
      }
    } as SMTPTransport.Options)

    return transporter
  }

  async sendMail(sendMailDto: SendMailDto): Promise<void> {
    const { receipents, subject, html } = sendMailDto
    const options: nodemailer.SendMailOptions = {
      from: this.configService.get<string>('EMAIL_USER'),
      to: receipents,
      subject,
      html
    }

    const transporter = this.getEmailTrasporter()
    try {
      await transporter.sendMail(options)
    } catch(err) {
      console.log(err)
      throw new HttpException('Cannot send email', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }
}