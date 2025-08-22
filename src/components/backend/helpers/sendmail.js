const nodemailer = require('nodemailer');

const crd = {
    user1:"davish1478.be22@chitkara.edu.in",
    pass1:"ChitkaraMaster$##1",
}

exports.SendInvoiceMail = async (email) => {
    const mail = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: { user: crd.user1 , pass: crd.pass1 },

    });

    mail.sendMail({
        from: crd.user1,
        to: [email],
        subject: 'testing',
        html: 'kive o mitrooo',
    }  , (err) => {
        if (err) throw err;
        console.log(`Invoice Mail sent to ${email}`)
        return true;
    })
    return true;
};