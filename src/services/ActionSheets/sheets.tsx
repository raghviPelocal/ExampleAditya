import {registerSheet, SheetDefinition} from 'react-native-actions-sheet';
import TnCSheet from '@screens/RpOnboarding/ScreenRpPhoneVerification/ActionSheet';
import AddressBottomSheet from '@screens/CheckEligibility/ScreenPinCode/ActionSheet';
import FilterLeadListing from '@screens/LeadGeneration/ScreenLeadListing/ActionSheets/FilterLeadListing';

registerSheet('tncRpPhoneVerification-sheet', TnCSheet);
registerSheet('checkEligibilityAddress-sheet', AddressBottomSheet);
registerSheet('filterLeadListing-sheet', FilterLeadListing);

declare module 'react-native-actions-sheet' {
  interface Sheets {
    'tncRpPhoneVerification-sheet': SheetDefinition<{
      payload: {
        mobNumber: number;
        company_type: string;
        whatsapp_notification: boolean;
      };
    }>;
    'checkEligibilityAddress-sheet': SheetDefinition<{
      payload: {data: any};
    }>;
    'filterLeadListing-sheet': SheetDefinition<{
      payload: {data: any};
    }>;
  }
}

export {};
