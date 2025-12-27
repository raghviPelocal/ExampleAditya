export interface BankingItem {
    id: string;
    name: string;
    link: string;
    status: string;
    softDelete: boolean;
    pushBackStatus: string;
  }
  
  export const DUMMY_BANKING_LIST: BankingItem[] = [
    {
      id: '1',
      name: 'Ramesh Jain',
      link: 'Account Aggressor Link',
      status: 'Link Send',
      softDelete: false,
      pushBackStatus: '-',
    },
    {
      id: '2',
      name: 'Manish Jain',
      link: 'Account Aggressor Link',
      status: 'Link Send',
      softDelete: false,
      pushBackStatus: '-',
    },
    {
      id: '3',
      name: 'Suresh Kemble',
      link: 'Account Aggressor Link',
      status: 'Link Send',
      softDelete: false,
      pushBackStatus: '-',
    },
  ];
  