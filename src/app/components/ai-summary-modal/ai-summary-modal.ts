import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-ai-summary-modal',
  imports: [CommonModule],
  templateUrl: './ai-summary-modal.html',
  styleUrl: './ai-summary-modal.css'
})
export class AiSummaryModal {
  @Input() currentFilteredData: any[] = [];
  @Input() filters: any = {};

  isOpen = false;
  isLoading = false;
  isError = false;
  summaryContent: string | null = null;


  openModal() {
    console.log('[AI Modal] openModal called.');
    this.isOpen = true;
    this.generateSummary();
  }

  async generateSummary() {
    console.log('[AI Modal] generateSummary called. Data:', this.currentFilteredData, 'Filters:', this.filters);
    this.isLoading = true;
    this.isError = false;
    this.summaryContent = null;

    if (!this.currentFilteredData || this.currentFilteredData.length === 0) {
      console.log('[AI Modal] No data available for summary.');
      this.summaryContent = "<p>No data available to generate a summary. Please adjust your filters and try again.</p>";
      this.isLoading = false;
      return;
    }

    const date = this.filters?.date || new Date().toISOString().slice(0, 10);
    const prompt = `
      Generate a concise daily summary report for a child activity center based on the following JSON data for ${date}.
      The data represents the entry presence records for the day.

      Data:
      ${JSON.stringify(this.currentFilteredData, null, 2)}

      Please structure the report with the following sections:
      1.  **Attendance Overview:** Start with a general summary sentence. State the total number of children present and the total number of children absent.
      2.  **Module Breakdown:** List each module and the number of children who were present for it.
      3.  **Absences & Pending:** List the names of any children marked as 'ABSENT' or 'PENDING'. If none, state that.
      4.  **Closing Remark:** End with a positive and professional closing sentence.

      Format the output clearly using Markdown.
    `;

    try {
      const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
      const payload = { contents: chatHistory };
      const apiKey = ""; // Add your Gemini API key here
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`API request failed with status ${response.status}`);

      const result = await response.json();

      if (result.candidates && result.candidates[0]?.content?.parts[0]?.text) {
        const summaryText = result.candidates[0].content.parts[0].text;
        this.summaryContent = summaryText.replace(/\n/g, '<br>');
      } else {
        throw new Error("Invalid response structure from API.");
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      this.isError = true;
    } finally {
      this.isLoading = false;
    }
  }

  closeModal() {
    this.isOpen = false;
    this.isLoading = false;
    this.isError = false;
    this.summaryContent = null;
  }
}
