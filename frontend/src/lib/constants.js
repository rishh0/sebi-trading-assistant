export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // keep in sync with app.py
export const MAX_QUESTION_CHARS = 1000; // keep in sync with app.py
export const MAX_HISTORY_TURNS = 3; // previous Q&A pairs sent for follow-up questions
export const MAX_HISTORY_ANSWER_CHARS = 1500;
export const WAKE_BANNER_DELAY_MS = 1500; // only show the banner if the server is actually asleep
