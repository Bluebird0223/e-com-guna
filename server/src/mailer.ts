import nodemailer from 'nodemailer';

class Mailer {
    private static instance: Mailer;
    private transporter: nodemailer.Transporter;

    private constructor() {
        // For demo purposes, using Ethereal email
        this.transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: 'ethereal.user@ethereal.email', // Replace with valid credentials for real usage
                pass: 'ethereal.pass',
            },
        });
    }

    public static getInstance(): Mailer {
        if (!Mailer.instance) {
            Mailer.instance = new Mailer();
        }
        return Mailer.instance;
    }

    public async sendMail(to: string, subject: string, text: string): Promise<void> {
        try {
            const info = await this.transporter.sendMail({
                from: '"Task Manager" <no-reply@taskmanager.com>',
                to,
                subject,
                text,
            });
            console.log('Message sent: %s', info.messageId);
        } catch (error) {
            console.error('Error sending email:', error);
        }
    }
}

export default Mailer;
