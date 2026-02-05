
export interface CompanyData {
  name: string;
  kvk: string;
  address: string;
  email: string;
  phone: string;
  websiteUrl: string;
}

export interface QuestionnaireData {
  company: CompanyData;
  personalDataTypes: string[];
  purposes: string[];
  legalBasis: string[];
  retentionPeriods: string;
  thirdParties: {
    shared: boolean;
    categories: string[];
  };
  cookies: {
    functional: boolean;
    analytical: boolean;
    marketing: boolean;
    googleAnalytics: boolean;
    marketingPixels: boolean;
  };
  securityMeasures: string;
  rightsConfirmed: boolean;
  minorsTargeted: boolean;
  changesCommunication: string;
}

export type Step = 'questionnaire' | 'generating' | 'result';
