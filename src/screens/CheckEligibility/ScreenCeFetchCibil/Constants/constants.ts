export interface initialStateCECibilScore {
  isLoadingCibilData: boolean;
  ceCibilData: CECibilResponse | undefined;
  ceCibilError: string;
  isLoadingItrDetails: boolean;
  itrDetailsData: ItrResponse | undefined;
  itrDetailsError: string;
}

export interface CECibilRequest {
  leadId: number;
}

export interface CECibilResponse {
  statusCode: number;
  message: string;
  data: {
    cibil_score: string;
    status: boolean;
    mobile_no: string;
    email: string;
  };
}

export interface ItrRequest {
  leadId: number;
}

export interface ItrResponse {
  statusCode: number;
  message: string;
  data: ItrSuccessData[];

  // code: number;
  // successdata: ItrSuccessData[];
  // errordata: string[];
}

export interface ItrSuccessData {
  fforder: string;
  status: string;
  product: string;
  pan: string;
  gstin: string | null;
  lenderrefnumber: string;
}

export const creditLabels = [
  {
    name: 'Poor',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor1',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor2',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor3',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor4',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor5',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor6',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor7',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor8',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor9',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Poor10',
    activeBarColor: '#E52027',
    labelColor: '#E52027',
  },
  {
    name: 'Average1',
    activeBarColor: '#F09119',
    labelColor: '#F09119',
  },
  {
    name: 'Average2',
    activeBarColor: '#F09119',
    labelColor: '#F09119',
  },
  {
    name: 'Good1',
    activeBarColor: '#B3AF0E',
    labelColor: '#B3AF0E',
  },
  {
    name: 'Good2',
    activeBarColor: '#B3AF0E',
    labelColor: '#B3AF0E',
  },
  {
    name: 'Excellent1',
    activeBarColor: '#089644',
    labelColor: '#089644',
  },
  {
    name: 'Excellent',
    activeBarColor: '#089644',
    labelColor: '#089644',
  },
  {
    name: 'Excellent2',
    activeBarColor: '#089644',
    labelColor: '#089644',
  },
];
