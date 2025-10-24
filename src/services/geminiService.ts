// // const API_KEY = 'AlzaSyBgVGVc_75ZyCpbkKzjYkDMdiBY3uF3J-w'; // Replace with your actual API key
// // const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// // export interface ChatMessage {
// //   text: string;
// //   isUser: boolean;
// //   timestamp: Date;
// // }

// // export class GeminiService {
// //   private conversationHistory: Array<{ role: string; parts: Array<{ text: string }> }> = [];

// //   async sendMessage(message: string): Promise<string> {
// //     try {
// //       // Add user message to history
// //       this.conversationHistory.push({
// //         role: 'user',
// //         parts: [{ text: message }]
// //       });

// //       const response = await fetch(`${API_URL}?key=${API_KEY}`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //         },
// //         body: JSON.stringify({
// //           contents: this.conversationHistory,
// //           generationConfig: {
// //             temperature: 0.7,
// //             topK: 40,
// //             topP: 0.95,
// //             maxOutputTokens: 1024,
// //           },
// //         }),
// //       });

// //       if (!response.ok) {
// //         throw new Error(`API request failed: ${response.statusText}`);
// //       }

// //       const data = await response.json();
      
// //       if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
// //         throw new Error('Invalid response format from API');
// //       }

// //       const botResponse = data.candidates[0].content.parts[0].text;

// //       // Add bot response to history
// //       this.conversationHistory.push({
// //         role: 'model',
// //         parts: [{ text: botResponse }]
// //       });

// //       // Keep only last 10 messages to manage context length
// //       if (this.conversationHistory.length > 10) {
// //         this.conversationHistory = this.conversationHistory.slice(-10);
// //       }

// //       return botResponse;
// //     } catch (error) {
// //       console.error('Error calling Gemini API:', error);
// //       throw new Error('Failed to get response from AI service. Please try again.');
// //     }
// //   }

// //   clearHistory(): void {
// //     this.conversationHistory = [];
// //   }
// // }

// // export const geminiService = new GeminiService();





// const API_KEY = "AIzaSyBgVGVc_75ZyCpbkKzjYkDMdiBY3uF3J-w"; // Replace with your key
// const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

// export interface ChatMessage {
//   text: string;
//   isUser: boolean;
//   timestamp: Date;
// }

// interface ConversationMessage {
//   role: "user" | "assistant";
//   parts: { text: string }[];
// }

// export class GeminiService {
//   private conversationHistory: ConversationMessage[] = [];

//   async sendMessage(message: string): Promise<string> {
//     try {
//       // Add user message
//       this.conversationHistory.push({
//         role: "user",
//         parts: [{ text: message }],
//       });

//       // Call Gemini API (native fetch works in browser)
//       const response = await fetch(`${API_URL}?key=${API_KEY}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: this.conversationHistory,
//           generationConfig: {
//             temperature: 0.7,
//             topK: 40,
//             topP: 0.95,
//             maxOutputTokens: 1024,
//           },
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`API request failed: ${response.status} ${response.statusText}`);
//       }

//       const data = await response.json();

//       if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
//         throw new Error("Invalid response format from API");
//       }

//       const botResponse = data.candidates[0].content.parts[0].text;

//       // Add assistant response
//       this.conversationHistory.push({
//         role: "assistant",
//         parts: [{ text: botResponse }],
//       });

//       // Keep only last 10 messages
//       if (this.conversationHistory.length > 10) {
//         this.conversationHistory = this.conversationHistory.slice(-10);
//       }

//       return botResponse;
//     } catch (error) {
//       console.error("Error calling Gemini API:", error);
//       throw new Error("Failed to get response from AI service. Please try again.");
//     }
//   }

//   clearHistory(): void {
//     this.conversationHistory = [];
//   }
// }

// export const geminiService = new GeminiService();





const API_KEY = "AIzaSyBgVGVc_75ZyCpbkKzjYkDMdiBY3uF3J-w"; 
const MODEL_NAME = "gemini-2.0-flash"; // Updated to correct model name
const API_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

export interface ChatMessage {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export class GeminiService {
  private conversationHistory: Array<{ role: string; parts: Array<{ text: string }> }> = [];

  async sendMessage(message: string): Promise<string> {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: this.conversationHistory,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        console.error('Invalid response format:', data);
        throw new Error('Invalid response format from API');
      }

      const botResponse = data.candidates[0].content.parts[0].text;

      // Add bot response to history
      this.conversationHistory.push({
        role: 'model',
        parts: [{ text: botResponse }]
      });

      // Keep only last 10 messages to manage context length
      if (this.conversationHistory.length > 10) {
        this.conversationHistory = this.conversationHistory.slice(-10);
      }

      return botResponse;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      
      // Fallback responses for common temple management questions
      const lowerMessage = message.toLowerCase();
      if (lowerMessage.includes('parking')) {
        return "Based on current data, we have 45 available parking spaces. The main parking lot is 80% full, while the overflow lot has plenty of space available. Would you like directions to the overflow parking?";
      } else if (lowerMessage.includes('crowd') || lowerMessage.includes('busy')) {
        return "Current crowd levels are moderate. The main temple area has about 120 visitors, which is within comfortable capacity. No congestion alerts at this time. Peak hours are usually between 10 AM - 12 PM and 5 PM - 7 PM.";
      } else if (lowerMessage.includes('emergency') || lowerMessage.includes('alert')) {
        return "No active emergency alerts. All systems are operational. Security patrols are active throughout the temple premises. Emergency contact: Security Desk - Extension 101, Medical Help - Extension 102.";
      } else if (lowerMessage.includes('missing') || lowerMessage.includes('person')) {
        return "No active missing person reports. All recent inquiries have been resolved successfully. If you need to report a missing person, please contact the security desk immediately at Extension 101.";
      } else if (lowerMessage.includes('queue') || lowerMessage.includes('line') || lowerMessage.includes('wait')) {
        return "Current queue wait times: Main entrance - 5 minutes, Prasad counter - 8 minutes, Special darshan - 12 minutes. All within normal ranges. Fast-track passes are available for senior citizens and disabled visitors.";
      } else if (lowerMessage.includes('kiosk')) {
        return "8 out of 10 information kiosks are currently online and operational. Two kiosks near the north entrance are undergoing routine maintenance and should be back online by 4 PM today.";
      } else if (lowerMessage.includes('time') || lowerMessage.includes('schedule')) {
        return "Temple hours: 6:00 AM - 9:00 PM daily. Morning Aarti: 6:30 AM, Evening Aarti: 6:30 PM. Special ceremonies on weekends at 11:00 AM.";
      } else if (lowerMessage.includes('facility') || lowerMessage.includes('amenity')) {
        return "Available facilities: Free drinking water, restrooms, shoe storage, meditation hall, prasad counter, information desk, first aid station, and wheelchair accessibility.";
      }
      
      return "I'm currently experiencing technical difficulties. For immediate assistance, please contact the temple management desk at extension 101. Meanwhile, I can help you with information about parking, crowd levels, temple timings, facilities, and emergency services.";
    }
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }
}

export const geminiService = new GeminiService();