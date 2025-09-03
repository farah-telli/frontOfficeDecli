import { Component, Input } from '@angular/core';
import { AI_SUMMARY_PROMPT,AI_API_INFORMATION, DEFAULT_SUMMARY_CONTENT} from './ai-summary-modal-constant';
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
      this.summaryContent = DEFAULT_SUMMARY_CONTENT;
      this.isLoading = false;
      return;
    }

    const date = this.filters?.date || new Date().toISOString().slice(0, 10);
    const prompt = AI_SUMMARY_PROMPT
      .replace('{date}', date)
      .replace('{data}', JSON.stringify(this.currentFilteredData, null, 2));

    try {
      const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
      const payload = { contents: chatHistory };

      const response = await fetch(AI_API_INFORMATION.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`API request failed with status ${response.status}`);

      const result = await response.json();

      if (result?.candidates?.[0]?.content?.parts?.[0]?.text) {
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
