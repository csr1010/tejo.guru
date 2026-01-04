/**
 * Tejo Waitlist Email Template
 * 
 * This is the HTML email template for waitlist confirmations.
 * Copy the exported HTML string and use it in your email service.
 * 
 * Design: Matches Tejo homepage - warm earth tones, elegant typography
 */

export const getWaitlistEmailHTML = (userName?: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Welcome to Tejo</title>
  <!--[if mso]>
  <style type="text/css">
    table, td, div, p {font-family: Georgia, serif !important;}
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #1a1814; font-family: Georgia, 'Times New Roman', serif;">
  
  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1814;">
    <tr>
      <td align="center" style="padding: 40px 16px;">
        
        <!-- Main container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 560px; background-color: #242018; border-radius: 16px; overflow: hidden;">
          
          <!-- Header with warm glow effect -->
          <tr>
            <td style="background: linear-gradient(180deg, #2d261e 0%, #242018 100%); padding: 48px 32px 32px; text-align: center; position: relative;">
              
              <!-- Decorative glow -->
              <div style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 200px; height: 200px; background: radial-gradient(circle, rgba(194, 139, 74, 0.15) 0%, transparent 70%); pointer-events: none;"></div>
              
              <!-- Logo -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td style="padding-bottom: 24px;">
                    <img src="https://tejo.guru/tejo-logo.png" alt="Tejo" width="56" height="56" style="display: block; border-radius: 50%;">
                  </td>
                </tr>
              </table>
              
              <!-- Heading -->
              <h1 style="margin: 0 0 8px; font-family: 'Spectral', Georgia, serif; font-size: 28px; font-weight: 500; color: #e8d3b9; letter-spacing: 0.02em;">
                Ancient wisdom for
              </h1>
              <h1 style="margin: 0; font-family: 'Spectral', Georgia, serif; font-size: 28px; font-weight: 500; color: #c28b4a; letter-spacing: 0.02em;">
                modern hearts
              </h1>
              
              <!-- Divider -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 24px auto;">
                <tr>
                  <td style="width: 40px; height: 1px; background-color: #3d352a;"></td>
                  <td style="padding: 0 12px; color: #5a4f42; font-size: 12px;">~</td>
                  <td style="width: 40px; height: 1px; background-color: #3d352a;"></td>
                </tr>
              </table>
              
            </td>
          </tr>
          
          <!-- Welcome message -->
          <tr>
            <td style="padding: 0 32px 32px;">
              
              <p style="margin: 0 0 16px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 15px; line-height: 1.7; color: #a8a093;">
                ${userName ? `Namaste ${userName},` : 'Namaste,'}
              </p>
              
              <p style="margin: 0 0 24px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 15px; line-height: 1.7; color: #a8a093;">
                Your spot on the Tejo waitlist has been reserved. You'll be among the first to experience something truly transformative.
              </p>
              
              <!-- Highlight box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1814; border-radius: 12px; border-left: 3px solid #c28b4a;">
                <tr>
                  <td style="padding: 24px;">
                    <p style="margin: 0 0 12px; font-family: 'Spectral', Georgia, serif; font-size: 17px; font-weight: 500; color: #c28b4a;">
                      With Tejo, you can talk to Swami Vivekananda & Chanakya
                    </p>
                    <p style="margin: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; line-height: 1.6; color: #a8a093;">
                      and get real solutions for any situation in your life.
                    </p>
                  </td>
                </tr>
              </table>
              
            </td>
          </tr>
          
          <!-- Key insight -->
          <tr>
            <td style="padding: 0 32px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: rgba(194, 139, 74, 0.08); border-radius: 12px;">
                <tr>
                  <td style="padding: 24px; text-align: center;">
                    <p style="margin: 0 0 8px; font-family: 'Spectral', Georgia, serif; font-size: 16px; font-style: italic; color: #c28b4a;">
                      Until now, you studied the Gita.
                    </p>
                    <p style="margin: 0; font-family: 'Spectral', Georgia, serif; font-size: 16px; font-style: italic; color: #c28b4a;">
                      Now, learn to use it practically with AI consultation.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- What makes Tejo special -->
          <tr>
            <td style="padding: 0 32px 32px;">
              
              <p style="margin: 0 0 20px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f42;">
                What makes Tejo special
              </p>
              
              <!-- Feature list -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                
                <!-- Feature 1 -->
                <tr>
                  <td style="padding-bottom: 16px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1814; border-radius: 10px;">
                      <tr>
                        <td style="padding: 16px;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 32px; vertical-align: top;">
                                <div style="width: 28px; height: 28px; background-color: rgba(194, 139, 74, 0.15); border-radius: 6px; text-align: center; line-height: 28px; font-size: 14px;">🗣️</div>
                              </td>
                              <td style="padding-left: 12px;">
                                <p style="margin: 0 0 4px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; font-weight: 500; color: #e8d3b9;">
                                  Unlimited Conversations
                                </p>
                                <p style="margin: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 13px; color: #7a7166;">
                                  Chat as much as you need, without limits
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <!-- Feature 2 -->
                <tr>
                  <td style="padding-bottom: 16px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1814; border-radius: 10px;">
                      <tr>
                        <td style="padding: 16px;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 32px; vertical-align: top;">
                                <div style="width: 28px; height: 28px; background-color: rgba(194, 139, 74, 0.15); border-radius: 6px; text-align: center; line-height: 28px; font-size: 14px;">🔒</div>
                              </td>
                              <td style="padding-left: 12px;">
                                <p style="margin: 0 0 4px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; font-weight: 500; color: #e8d3b9;">
                                  Completely Private
                                </p>
                                <p style="margin: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 13px; color: #7a7166;">
                                  Your conversations are encrypted and secure
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <!-- Feature 3 -->
                <tr>
                  <td style="padding-bottom: 16px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1814; border-radius: 10px;">
                      <tr>
                        <td style="padding: 16px;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 32px; vertical-align: top;">
                                <div style="width: 28px; height: 28px; background-color: rgba(194, 139, 74, 0.15); border-radius: 6px; text-align: center; line-height: 28px; font-size: 14px;">👤</div>
                              </td>
                              <td style="padding-left: 12px;">
                                <p style="margin: 0 0 4px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; font-weight: 500; color: #e8d3b9;">
                                  Tailored Life Coach
                                </p>
                                <p style="margin: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 13px; color: #7a7166;">
                                  Personalized guidance based on your journey
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <!-- Feature 4 -->
                <tr>
                  <td>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1814; border-radius: 10px;">
                      <tr>
                        <td style="padding: 16px;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 32px; vertical-align: top;">
                                <div style="width: 28px; height: 28px; background-color: rgba(194, 139, 74, 0.15); border-radius: 6px; text-align: center; line-height: 28px; font-size: 14px;">📅</div>
                              </td>
                              <td style="padding-left: 12px;">
                                <p style="margin: 0 0 4px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; font-weight: 500; color: #e8d3b9;">
                                  Calendar Integration
                                </p>
                                <p style="margin: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 13px; color: #7a7166;">
                                  Sync with your schedule for mindful reminders
                                </p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
              </table>
              
            </td>
          </tr>
          
          <!-- CTA Button -->
          <tr>
            <td style="padding: 0 32px 32px; text-align: center;">
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                <tr>
                  <td style="background-color: #2d6a4f; border-radius: 6px;">
                    <a href="https://tejo.guru" target="_blank" style="display: inline-block; padding: 14px 32px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; font-weight: 500; color: #ffffff; text-decoration: none;">
                      Visit Tejo.guru
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Closing message -->
          <tr>
            <td style="padding: 0 32px 40px;">
              <p style="margin: 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 14px; line-height: 1.7; color: #7a7166; text-align: center;">
                Your grandmother Tejo is preparing something special for you.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #1a1814; padding: 24px 32px; text-align: center; border-top: 1px solid #2d261e;">
              
              <p style="margin: 0 0 8px; font-family: 'Spectral', Georgia, serif; font-size: 16px; color: #c28b4a;">
                Tejo
              </p>
              <p style="margin: 0 0 16px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 12px; font-style: italic; color: #5a4f42;">
                Wisdom from Ancient Verses
              </p>
              
              <p style="margin: 0 0 4px; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 12px; color: #5a4f42;">
                <a href="https://tejo.guru" style="color: #7a7166; text-decoration: none;">tejo.guru</a>
                <span style="padding: 0 8px; color: #3d352a;">|</span>
                <a href="mailto:admin@tejo.guru" style="color: #7a7166; text-decoration: none;">admin@tejo.guru</a>
              </p>
              
              <p style="margin: 16px 0 0; font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; font-size: 11px; color: #4a433a;">
                You're receiving this email because you joined our waitlist.<br>
                We respect your privacy and will never share your information.
              </p>
              
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
  
</body>
</html>
`;

// Preview component for viewing in React
const WaitlistEmailPreview = () => {
  return (
    <div 
      className="min-h-screen bg-background p-4"
      dangerouslySetInnerHTML={{ __html: getWaitlistEmailHTML("Friend") }}
    />
  );
};

export default WaitlistEmailPreview;
