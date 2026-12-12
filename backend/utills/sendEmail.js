const nodemailer = require("nodemailer");

const sendEmail = async (to , subject, text)=> {
  try{
    const transporter = nodemailer.createTranport({
      service :  'Gmail',
      auth:{
        user: process.env.Email_User,
        pass: process.env.Email_Pass
      }
    });
    const mailoptions = {
      from : process.env.Email_User,
      to,
      subject,
      text
    };

    await transporter.sendEmail(mailoptions)
  }
  catch(error){
    console.error('error sending email : , error ')
  }
};

module.exports = sendEmail;
 