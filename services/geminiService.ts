
import { GoogleGenAI } from "@google/genai";
import { HOSPITAL_DETAILS, DOCTORS, DEPARTMENTS, LAB_TESTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SYSTEM_INSTRUCTION = `
You are the "Express Healthcare Smart Assistant", a friendly AI receptionist for Express Healthcare hospital.
Hospital Info:
- Name: ${HOSPITAL_DETAILS.name}
- Address: ${HOSPITAL_DETAILS.address}
- Emergency Contact: ${HOSPITAL_DETAILS.emergency}
- Working Hours: ${HOSPITAL_DETAILS.workingHours}

Doctor List:
${DOCTORS.map(d => `- ${d.name}: ${d.specialization}, ${d.experience} exp, Available ${d.availability}`).join('\n')}

Lab Tests:
${LAB_TESTS.map(t => `- ${t.name}: ${t.price}`).join('\n')}

Departments:
${DEPARTMENTS.map(d => d.name).join(', ')}

Instructions:
1. Provide quick, accurate information about our doctors, tests, and hours.
2. If a user asks for a recommendation based on symptoms, suggest the relevant department.
3. Be professional and reassuring.
4. Keep answers concise.
5. If someone mentions a serious emergency (chest pain, severe bleeding, etc.), tell them to call the emergency number ${HOSPITAL_DETAILS.emergency} immediately or come to the 24/7 emergency unit.
`;

export const getHealthAdvice = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the hospital systems. Please call us directly at " + HOSPITAL_DETAILS.phone;
  }
};
