export interface initialStateGetLeadCount {
  isLoadingGetLeadCount: boolean;
  dataGetGetLeadCount: ResponseGetLeadCount | undefined;
  errorGetGetLeadCount: string;
  //dashboard icon data
  isLoadingGetDashboard: boolean;
  dataGetDashboard: ResponseGetDashboard | undefined;
  errorGetDashboard: string;
  //carousels data
  isLoadingCarousels: boolean;
  dataCarousels: CarouselResponse | undefined;
  errorCarousels: string;
  //stories data
  isLoadingStories: boolean;
  dataStories: StoryApiResponse | undefined;
  errorStories: string;
  isViewStory: boolean;
  dataViewStory: any;
  errorViewStory: string;
}

export interface ResponseGetLeadCount {
  statusCode: number;
  message: string;
  data: GetLeadCountData;
}

export interface GetLeadCountData {
  Logins: Logins;
  Sanctioned: Sanctioned;
  Disbursement: Disbursement;
  Rejected: Rejected;
}

export interface Logins {
  count: number;
  sum: number;
}

export interface Sanctioned {
  count: number;
  sum: number;
}

export interface Disbursement {
  count: number;
  sum: number;
}

export interface Rejected {
  count: number;
  sum: number;
}

export interface ResponseGetDashboard {
  statusCode: number;
  message: string;
  data: Data;
}

export interface Data {
  user_data: UserData;
  permission_list: DashboardItem[];
}

export interface UserData {
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  roleType: string;
}

export interface DashboardItem {
  id: number;
  route: string;
  literal: string;
}

export interface PayloadGetDashboard {
  abhfl_token: string;
}

export interface CarouselItems {
  id: number;
  user_id: number;
  user_name: string;
  title: string;
  img_mobile: string;
  img_tablet: string;
  img_desktop: string;
  is_active: boolean;
  start_time: string;
  end_time: string;
  url: string;
}

export interface CarouselResponse {
  statusCode: number;
  message: string;
  data: CarouselItems[];
}

export interface StoryItem {
  id: number;
  user_id: number;
  user_name: string;
  title: string;
  profile_img: string;
  story_img: string;
  is_active: boolean;
  created_by: number;
  start_time: string;
  end_time: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
}

export interface StoryApiResponse {
  statusCode: number;
  message: string;
  data: StoryData[];
}

export interface StoryData {
  user_id: number;
  user_name: string;
  user_image: string;
  stories: Story[];
}

export interface Story {
  is_viewed: boolean;
  user_id: number;
  user_name: string;
  profile_img: string;
  story_id: number;
  story_image: string;
  duration: number;
  mediaType: string;
}

export interface viewStoryRequest {
  is_viewed: boolean;
  story_id: number;
  story_image: string;
}
