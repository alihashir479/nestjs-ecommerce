import { Body, Controller, Post } from "@nestjs/common";
import { EmailService } from "./email.service";
import { SendMailDto } from "./dto/send-mail.dto";

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  async sendEmail(@Body() sendMailDto: SendMailDto) {
    await this.emailService.sendMail(sendMailDto)
    return { message: 'Email send successfully' }
  }
}