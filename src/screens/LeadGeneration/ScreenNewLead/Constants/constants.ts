export interface initialStateLeadProduct {
  isLoadingLeadProduct: boolean;
  leadProductData: LeadProductResponse | undefined;
  leadProductError: string;
}
export interface initialStateLeadVariant {
  isLoadingVariant: boolean;
  variantData: VariantResponse | undefined;
  variantError: string;
}
export interface initialStateLeadSubVariant {
  isLoadingSubVariant: boolean;
  subVariantData: SubVariantResponse | undefined;
  subVariantError: string;
}
export interface initialStateCreateLead {
  isLoadingCreateLead: boolean;
  createLeadData: CreateLeadResponse | undefined;
  createLeadError: string;
}
export interface initialStateLeadBranch {
  isLoadingLeadBranch: boolean;
  leadBranchData: LeadBranchResponse | undefined;
  leadBranchError: string;

  isLoadingUserData: boolean;
  userData: UserDataResponse | undefined;
  userDataError: string;
}

export interface UserDataResponse {
  statusCode: number;
  message: string;
  data: UserDetailsData;
}

interface UserDetailsData {
  user: User1;
}
interface User1 {
  _id: string;
  password: string | null;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  partnerCode: string;
  userLoginID: string;
  userType: string;
}

export interface PayloadUserData {
  email: string; //abhfl email of user
}

export interface initialStateLeadRMName {
  isLoadingLeadRMName: boolean;
  leadRMNameData: LeadRMNameResponse | undefined;
  leadRMNameError: string;
}
export interface Product {
  id: number;
  product_name: string;
}
export interface ProductValues {
  value: number;
  label: string;
}

export interface LeadProductResponse {
  statusCode: number;
  message: string;
  data: Product[];
}

export interface SubVariant {
  id: number;
  sub_varient_name: string;
  push_to: string;
}

export interface SubVariantResponse {
  statusCode: number;
  message: string;
  data: SubVariant[];
}
export interface SubVariantRequest {
  productId: number;
  variantId: number;
}

export interface Variant {
  id: number;
  varient_name: string;
}

export interface VariantResponse {
  statusCode: number;
  message: string;
  data: Variant[];
}

export interface CreateLeadRequest {
  first_name: string;
  last_name: string;
  mobile_no: string;
  product: number;
  varient: number;
  sub_varient: number;
  pincode: number;
  city: string;
  email: string;
  disbursement_date: string;
  proprty_identified: boolean;
  loan_amount: number;
  employment_type: string | undefined;
  user_login_id: string;
  partner_code: string;
}

interface User {
  id: number;
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  role_id: number | null;
}

export interface CreateLeadData {
  first_name: string;
  last_name: string;
  email: string;
  mobile_no: string;
  product: number;
  varient: number;
  sub_varient: number;
  pincode: number;
  city: string;
  status: string;
  is_deleted: boolean;
  user: User;
  created_at: string;
  disbursement_date: string;
  proprty_identified: boolean;
  id: number;
  updated_at: string;
  loan_amount: string;
}

export interface CreateLeadResponse {
  statusCode: number;
  message: string;
  responseCode: number;
  data: {
    name: string;
    email: string;
    mobile_no: string;
    product: number;
    varient: number;
    sub_varient: number;
    pincode: number;
    city: string;
    status: string;
    is_deleted: boolean;
    user: {
      id: number;
      firstname: string | null;
      lastname: string | null;
      email: string | null;
      role_id: number | null;
    };
    created_at: string;
    disbursement_date: string;
    proprty_identified: boolean;
    id: number;
    updated_at: string;
    loan_amount: string;
  };
}

export const RadioBtnData = [
  {
    id: '1', // acts as primary key, should be unique and non-empty string
    label: 'Salaried',
    value: 'Salaried',
    color: '#70B865',
  },
  {
    id: '2',
    label: 'SENP',
    value: 'SENP',
    color: '#70B865',
    // disabled: true,
  },
  {
    id: '3',
    label: 'SEP',
    value: 'SEP',
    color: '#70B865',
    // disabled: true,
  },
  // {
  //   id: '4',
  //   label: 'Others',
  //   value: 'Others',
  //   color: '#70B865',
  //   disabled: true,
  // },
];

export const AadharRadioButtonsData = [
  {
    id: '0',
    label: 'E-KYC',
    value: 'E-KYC',
    color: '#0F2A71',
  },
  {
    id: '1',
    label: 'Karza',
    value: 'Karza',
    color: '#0F2A71',
  },
];

export interface Branch {
  branch_code: string;
  branch_name: string;
}
export interface BranchList {
  account_name: string;
  source: string;
  sub_source: string;
  branches: Branch[];
}

export interface Data {
  rp_code: string;
  branch_list: BranchList;
}

export interface LeadBranchResponse {
  statusCode: number;
  message: string;
  data: Data;
}

export interface ResourceManager {
  abhfl_emp_id: string;
  name: string;
}

export interface LeadRMNameResponse {
  statusCode: number;
  message: string;
  data: ResourceManager[];
}

export interface PayloadRmName {
  branch_code: string;
  rp_code: string;
  employee_code: string;
}
export interface PayloadLeadBranch {
  rp_code: string;
}
export interface CreateLeadPayload {
  first_name: string;
  last_name: string;
  mobile_no: string;
  email: string;
  product: number;
  varient: number;
  sub_varient: number;
  pincode: number;
  city: string;
  disbursement_date: string;
  proprty_identified: boolean;
  loan_amount: number;
  employment_type: string;
  branch_code: string;
  branch_name: string;
  rm_code: string;
  rm_name: string;
  diy: boolean;
  source: string;
  sub_source: string;
  partner_code: string;
  user_login_id: string;
}
export interface LeadFormState {
  mobile: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface SetLeadFormPayload {
  mobile: string;
  email: string;
  firstName: string;
  lastName: string;
}


