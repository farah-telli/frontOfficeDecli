export const AI_SUMMARY_PROMPT = `
  Generate a concise daily summary report for a child activity center based on the following JSON data for {date}.
  The data represents the entry presence records for the day.

  Data:
  {data}

  Please structure the report with the following sections:
  1.  **Attendance Overview:** Start with a general summary sentence. State the total number of children present and the total number of children absent.
  2.  **Module Breakdown:** List each module and the number of children who were present for it.
  3.  **Absences & Pending:** List the names of any children marked as 'ABSENT' or 'PENDING'. If none, state that.
  4.  **Closing Remark:** End with a positive and professional closing sentence.

  Format the output clearly using Markdown.
`;

export const AI_SUMMARY_MODEL = 'gpt-3.5-turbo';

export const AI_API_INFORMATION = {
    apiKey: '',
    apiUrl: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=`,
};

export const DEFAULT_SUMMARY_CONTENT = "<p>No data available to generate a summary. Please adjust your filters and try again.</p>"
