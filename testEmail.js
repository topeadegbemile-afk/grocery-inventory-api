require('dotenv').config();

const sendEmail = require('./middleware/sendEmail');

const test = async () => {
    try {
        await sendEmail({
            to: 'adegbemiletope31@gmail.com',
            subject: 'Boku SuperMarket Test Email',
            html: `
                <h1>Email Test</h1>
                <p>If you received this email, your Gmail configuration is working.</p>
            `
        });

        console.log('TEST EMAIL SUCCESSFUL');
    } catch (error) {
        console.error('TEST EMAIL FAILED');
        console.error(error);
    }
};

test();