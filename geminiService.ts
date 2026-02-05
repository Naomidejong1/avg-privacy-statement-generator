
import { GoogleGenAI } from "@google/genai";
import { QuestionnaireData } from "../types";

export const generatePrivacyStatement = async (data: QuestionnaireData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Je bent een juridisch onderlegde webcopywriter gespecialiseerd in AVG/GDPR privacyverklaringen.
    Genereer een volledig, professioneel en AVG-proof privacy statement in het Nederlands op basis van de volgende gegevens:

    BEDRIJFSGEGEVENS:
    - Naam: ${data.company.name}
    - KvK: ${data.company.kvk}
    - Adres: ${data.company.address}
    - E-mail: ${data.company.email}
    - Telefoon: ${data.company.phone}
    - Website: ${data.company.websiteUrl}

    GEGEVENS & DOELEINDEN:
    - Soorten gegevens: ${data.personalDataTypes.join(', ')}
    - Doelen: ${data.purposes.join(', ')}
    - Grondslagen: ${data.legalBasis.join(', ')}
    - Bewaartermijn: ${data.retentionPeriods}

    DERDEN & COOKIES:
    - Delen met derden: ${data.thirdParties.shared ? 'Ja, met: ' + data.thirdParties.categories.join(', ') : 'Nee'}
    - Cookies: Functional: ${data.cookies.functional}, Analytical: ${data.cookies.analytical}, Marketing: ${data.cookies.marketing}
    - Google Analytics: ${data.cookies.googleAnalytics ? 'Ja' : 'Nee'}
    - Marketing Pixels: ${data.cookies.marketingPixels ? 'Ja' : 'Nee'}

    OVERIG:
    - Beveiliging: ${data.securityMeasures}
    - Minderjarigen: ${data.minorsTargeted ? 'Website richt zich op minderjarigen' : 'Website richt zich niet specifiek op minderjarigen'}
    - Communicatie wijzigingen: ${data.changesCommunication}

    EISEN VOOR DE TEKST:
    - Juridisch correcte structuur.
    - Heldere tussenkoppen.
    - Toegankelijke taal (B1/B2 niveau).
    - Gebruik "wij" vorm.
    - Voeg datum van vandaag toe als laatste wijziging.
    - Plaats contactgegevens onderaan.
    - Maak aparte secties voor cookies, rechten van betrokkenen en beveiliging.
    - Indien Google Analytics wordt gebruikt, voeg daar een specifieke paragraaf over toe.
    - Geen markdown titels met #, gebruik gewoon platte tekst of HTML-achtige koppen als dat helpt, maar liever gewoon een mooi opgemaakte string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });
    
    return response.text || "Er is een fout opgetreden bij het genereren van de tekst.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Kon het privacy statement niet genereren.");
  }
};
