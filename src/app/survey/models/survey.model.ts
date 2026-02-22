export type SurveyType = {
  surveyId: number,
  userId: number,
  surveyTitle: string,
  surveyDescription: string,
  createdOn: Date,
  endDate: Date,
  isActive: boolean
}

export type SurveyUser = {
  userId: number,
  emailId: string,
  password: string,
  fullName: string,
  mobileNo: string
}
