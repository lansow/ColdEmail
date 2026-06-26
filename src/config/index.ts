export const config = {
  mongodb: {
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017/cold_email_gen",
  },
  deepseek: {
    apiKey: process.env.DEEPSEEK_API_KEY || "",
    model: "deepseek-chat",
  },
  email: {
    smtp: {
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      user: process.env.SMTP_USER || "",
      pass: process.env.SMTP_PASS || "",
    },
    signature: {
      name: process.env.SENDER_NAME || "Your Name",
      title: process.env.SENDER_TITLE || "Software Developer",
      website: process.env.SENDER_WEBSITE || "https://yourwebsite.com",
      github: process.env.SENDER_GITHUB || "https://github.com/yourusername",
      instagram:
        process.env.SENDER_INSTAGRAM || "https://instagram.com/yourusername",
      resumeUrl:
        process.env.SENDER_RESUME_URL || "https://yourwebsite.com/resume.pdf",
    },
  },
};
