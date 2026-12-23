function read(name: string) {
  return process.env[name]?.trim() ?? "";
}

export function quoteEnv() {
  return {
    sheetsSpreadsheetId: read("GOOGLE_SHEETS_SPREADSHEET_ID"),
    sheetsTabName: read("GOOGLE_SHEETS_TAB_NAME"),
    sheetsClientEmail: read("GOOGLE_SHEETS_CLIENT_EMAIL"),
    sheetsPrivateKey: read("GOOGLE_SHEETS_PRIVATE_KEY").replace(/\\n/g, "\n"),
    telegramBotToken: read("TELEGRAM_BOT_TOKEN"),
    telegramChatId: read("TELEGRAM_CHAT_ID"),
    gmailNotifyTo: read("GMAIL_NOTIFY_TO"),
    gmailClientId: read("GMAIL_CLIENT_ID"),
    gmailClientSecret: read("GMAIL_CLIENT_SECRET"),
    gmailRefreshToken: read("GMAIL_REFRESH_TOKEN"),
    zohoApiKey: read("ZOHO_CPAAS_API_KEY"),
    zohoFromEmail: read("ZOHO_CPAAS_FROM_EMAIL"),
    turnstileSiteKey: read("NEXT_PUBLIC_TURNSTILE_SITE_KEY"),
    turnstileSecretKey: read("TURNSTILE_SECRET_KEY"),
  };
}

export function sheetsConfigured() {
  const env = quoteEnv();
  return Boolean(
    env.sheetsSpreadsheetId &&
      env.sheetsTabName &&
      env.sheetsClientEmail &&
      env.sheetsPrivateKey,
  );
}

export function telegramConfigured() {
  const env = quoteEnv();
  return Boolean(env.telegramBotToken && env.telegramChatId);
}

export function gmailConfigured() {
  const env = quoteEnv();
  return Boolean(
    env.gmailNotifyTo &&
      env.gmailClientId &&
      env.gmailClientSecret &&
      env.gmailRefreshToken,
  );
}

export function zohoConfigured() {
  const env = quoteEnv();
  return Boolean(env.zohoApiKey && env.zohoFromEmail);
}

export function turnstileConfigured() {
  const env = quoteEnv();
  return Boolean(env.turnstileSiteKey && env.turnstileSecretKey);
}
