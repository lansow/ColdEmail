import { config } from "../config/index.js";

export function generateEmailHTML(
  plainContent: string,
  subject: string,
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <!-- Header -->
    <div style="background: rgba(255, 255, 255, 0.95); border-radius: 20px 20px 0 0; padding: 40px 30px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
      <div style="font-size: 48px; margin-bottom: 20px;">👨‍💻</div>
      <h1 style="color: #2d3748; font-size: 28px; margin: 0 0 10px 0; font-weight: 700;">${config.email.signature.name}</h1>
      <p style="color: #667eea; font-size: 16px; margin: 0; font-weight: 600;">${config.email.signature.title}</p>
    </div>

    <!-- Content -->
    <div style="background: white; padding: 30px; border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;">
      <div style="color: #4a5568; font-size: 16px; line-height: 1.8; white-space: pre-wrap;">
        ${plainContent}
      </div>
    </div>

    <!-- Footer with Links -->
    <div style="background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); border-radius: 0 0 20px 20px; padding: 30px; text-align: center; border: 1px solid #e2e8f0; border-top: none;">
      <p style="color: #2d3748; font-size: 14px; margin: 0 0 20px 0; font-weight: 600;">Connect with me:</p>
      
      <div style="display: flex; justify-content: center; gap: 15px; flex-wrap: wrap;">
        <!-- Website -->
        <a href="${config.email.signature.website}" style="display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 25px; font-size: 14px; font-weight: 600; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4); transition: transform 0.2s;">
          🌐 Website
        </a>
        
        <!-- GitHub -->
        <a href="${config.email.signature.github}" style="display: inline-block; padding: 10px 20px; background: #2d3748; color: white; text-decoration: none; border-radius: 25px; font-size: 14px; font-weight: 600; box-shadow: 0 4px 15px rgba(45, 55, 72, 0.4); transition: transform 0.2s;">
          💻 GitHub
        </a>
        
        <!-- Resume -->
        <a href="${config.email.signature.resumeUrl}" style="display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; text-decoration: none; border-radius: 25px; font-size: 14px; font-weight: 600; box-shadow: 0 4px 15px rgba(240, 147, 251, 0.4); transition: transform 0.2s;">
          📄 Resume
        </a>
        
        <!-- Instagram -->
        <a href="${config.email.signature.instagram}" style="display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #fccc63 0%, #f56040 100%); color: white; text-decoration: none; border-radius: 25px; font-size: 14px; font-weight: 600; box-shadow: 0 4px 15px rgba(245, 96, 64, 0.4); transition: transform 0.2s;">
          📸 Instagram
        </a>
      </div>
      
      <p style="color: #a0aec0; font-size: 12px; margin: 20px 0 0 0;">
        This email was sent professionally and thoughtfully crafted for you.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}
