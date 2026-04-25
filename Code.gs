/**
 * Gmail AI Automation Agent
 * Classifies emails using Claude API and sends Telegram notifications.
 */

const CLAUDE_API_KEY = PropertiesService.getScriptProperties().getProperty('CLAUDE_API_KEY');
const TELEGRAM_BOT_TOKEN = PropertiesService.getScriptProperties().getProperty('TELEGRAM_BOT_TOKEN');
const TELEGRAM_CHAT_ID = PropertiesService.getScriptProperties().getProperty('TELEGRAM_CHAT_ID');

/**
 * Main function to process unread emails.
 * Run this on a time-based trigger (e.g., every hour or daily).
 */
function processEmails() {
  const threads = GmailApp.search('is:unread');
  
  for (const thread of threads) {
    const messages = thread.getMessages();
    const lastMessage = messages[messages.length - 1];
    
    const subject = lastMessage.getSubject();
    const sender = lastMessage.getFrom();
    const snippet = lastMessage.getPlainBody().substring(0, 500); // Send first 500 chars to AI
    
    const classification = classifyEmail(subject, sender, snippet);
    
    if (classification === 'Not Important') {
      thread.markRead();
      console.log(`Marked as read: ${subject}`);
    } else if (classification === 'Important') {
      sendTelegramNotification(subject, sender);
      console.log(`Notification sent for: ${subject}`);
    }
  }
}

/**
 * Calls Claude API to classify the email.
 * @return {string} 'Important' or 'Not Important'
 */
function classifyEmail(subject, sender, snippet) {
  const url = 'https://api.anthropic.com/v1/messages';
  
  const prompt = `Classify the following email as "Important" or "Not Important".
  Rules for Important:
  - Work-related requests
  - Personal messages from recognized people
  - Urgent alerts
  - Legal or financial notices
  
  Rules for Not Important:
  - Newsletters
  - Promotional offers
  - Generic social media notifications
  - Spam-like content
  
  Email Details:
  From: ${sender}
  Subject: ${subject}
  Content: ${snippet}
  
  Respond ONLY with the words "Important" or "Not Important".`;

  const payload = {
    model: 'claude-3-5-haiku-20241022', // As requested, using Claude Haiku
    max_tokens: 10,
    messages: [
      { role: 'user', content: prompt }
    ]
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'x-api-key': CLAUDE_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const result = JSON.parse(response.getContentText());
    const classification = result.content[0].text.trim();
    return classification.includes('Important') && !classification.includes('Not Important') ? 'Important' : 'Not Important';
  } catch (e) {
    console.error('Claude API Error: ' + e.toString());
    return 'Important'; // Default to important on error to avoid missing things
  }
}

/**
 * Sends a notification via Telegram Bot API.
 */
function sendTelegramNotification(subject, sender) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const text = `📧 *New Important Email*\n\n*From:* ${sender}\n*Subject:* ${subject}`;
  
  const payload = {
    chat_id: TELEGRAM_CHAT_ID,
    text: text,
    parse_mode: 'Markdown'
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  };

  UrlFetchApp.fetch(url, options);
}
