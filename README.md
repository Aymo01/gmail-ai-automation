# 📧 Gmail AI Automation Agent

An AI-powered Gmail automation system that classifies 
incoming emails using the Claude API, marks unimportant 
ones as read automatically, and sends real-time Telegram 
notifications for important messages.

## 🚀 Features

- ✅ AI email classification using Claude API (Haiku)
- ✅ Auto-marks low-priority emails as read
- ✅ Real-time Telegram notifications for important emails
- ✅ Runs automatically on daily trigger (zero manual intervention)
- ✅ Configurable importance rules via prompt engineering

## 🛠️ Tech Stack

- Google Apps Script (JavaScript)
- Anthropic Claude API (claude-haiku-4-5)
- Telegram Bot API
- Gmail API (built-in to Apps Script)

## ⚙️ How It Works

1. Trigger fires daily (or on schedule)
2. Script fetches unread emails from Gmail
3. Each email subject + sender sent to Claude API
4. Claude classifies: Important / Not Important
5. Not Important → marked as read automatically
6. Important → Telegram notification sent instantly

## 🔧 Setup

1. Open Google Apps Script (script.google.com)
2. Create a new project
3. Copy [Code.gs](https://github.com/Aymo01/gmail-ai-automation/blob/main/Code.gs) into the editor
4. Add your API keys in Script Properties:
   - CLAUDE_API_KEY
   - TELEGRAM_BOT_TOKEN
   - TELEGRAM_CHAT_ID
5. Set up a time-based trigger
6. Run and enjoy!

## 📸 Demo

![Demo Screenshot](screenshots/demo.png)

## 🔑 Environment Variables

See .env.example for required configuration keys.
Never commit real API keys to GitHub.

## 🎯 How This Looks on Your CV

```text
Gmail AI Automation System | Google Apps Script · Claude API · Telegram
- Built an AI email classification system processing daily Gmail inbox using Claude Haiku API
- Automated email triage with real-time Telegram notifications for important messages
- Zero manual intervention — fully trigger-based workflow
- GitHub: https://github.com/Aymo01/gmail-ai-automation
```

## 📄 License
MIT
