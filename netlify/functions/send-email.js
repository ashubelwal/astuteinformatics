const nodemailer = require('nodemailer');

exports.handler = async (event) => {
    // Only allow POST
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    let body;
    try {
        body = JSON.parse(event.body);
    } catch {
        return { statusCode: 400, body: 'Invalid JSON' };
    }

    const { name, email, company, service, message } = body;

    // Basic validation
    if (!name || !email || !message) {
        return { statusCode: 400, body: 'Missing required fields' };
    }

    // Create transporter using Gmail SMTP with App Password
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,      // set in Netlify env vars
            pass: process.env.GMAIL_APP_PASS,  // Gmail App Password (not your account password)
        },
    });

    const mailOptions = {
        from: `"Astute Informatics Website" <${process.env.GMAIL_USER}>`,
        to: 'ashutoshbelwal89@gmail.com',
        replyTo: email,
        subject: `New Enquiry from ${name}${company ? ` — ${company}` : ''}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: linear-gradient(135deg, #032D60, #0176D3); padding: 24px; border-radius: 12px 12px 0 0;">
                    <h2 style="color: white; margin: 0; font-size: 20px;">New Website Enquiry</h2>
                    <p style="color: rgba(255,255,255,0.7); margin: 4px 0 0; font-size: 13px;">astuteinformatics.com contact form</p>
                </div>
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; padding: 24px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px 0; vertical-align: top; width: 140px; color: #64748b; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Name</td>
                            <td style="padding: 10px 0; color: #0f172a; font-size: 15px; font-weight: 600;">${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 0; vertical-align: top; color: #64748b; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
                            <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #0176D3; font-size: 15px;">${email}</a></td>
                        </tr>
                        ${company ? `
                        <tr>
                            <td style="padding: 10px 0; vertical-align: top; color: #64748b; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Company</td>
                            <td style="padding: 10px 0; color: #0f172a; font-size: 15px;">${company}</td>
                        </tr>` : ''}
                        ${service ? `
                        <tr>
                            <td style="padding: 10px 0; vertical-align: top; color: #64748b; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Service</td>
                            <td style="padding: 10px 0; color: #0f172a; font-size: 15px;">${service}</td>
                        </tr>` : ''}
                        <tr>
                            <td colspan="2" style="padding-top: 16px; border-top: 1px solid #e2e8f0;">
                                <p style="color: #64748b; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 8px;">Message</p>
                                <p style="color: #0f172a; font-size: 15px; line-height: 1.6; white-space: pre-wrap; margin: 0;">${message}</p>
                            </td>
                        </tr>
                    </table>
                    <div style="margin-top: 24px; padding: 12px 16px; background: #eff6ff; border-radius: 8px; border-left: 3px solid #0176D3;">
                        <p style="margin: 0; font-size: 13px; color: #0176D3;">
                            💡 Reply directly to this email to respond to <strong>${name}</strong> at ${email}
                        </p>
                    </div>
                </div>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ success: true }),
        };
    } catch (err) {
        console.error('Email send error:', err);
        return {
            statusCode: 500,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Failed to send email' }),
        };
    }
};
