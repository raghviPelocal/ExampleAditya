export interface Customer {
    id: string;
    name: string;
    mobile: string;
    email: string;
    pan: string;
    dob: string;
    gender: string;
    pincode: string;
    action: string;
  }
  
  export const DUMMY_CUSTOMERS: Customer[] = [
    {
      id: '1',
      name: 'Raghvi Bhatnagar',
      mobile: '9675439210',
      email: 'raghvi.bhatnagar@gmail.com',
      pan: 'ADCPL3366A',
      dob: '21-01-1995',
      gender: 'Female',
      pincode: '400014',
      action: 'Account Aggregator',
    },
    {
      id: '2',
      name: 'Abhi Bhatnagar',
      mobile: '998986767',
      email: 'abhi@gmail.com',
      pan: 'ADCPL3321A',
      dob: '23-03-1996',
      gender: 'Female',
      pincode: '400023',
      action: 'Account Aggregator',
    },
    {
      id: '3',
      name: 'Tina Bhatnagar',
      mobile: '7865436757',
      email: 'tina@gmail.com',
      pan: 'ADCPL3321A',
      dob: '23-03-1992',
      gender: 'Female',
      pincode: '400023',
      action: 'Account Aggregator',
    },
  ];
  