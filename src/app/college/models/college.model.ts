export type CollegeUser = {
    userId: number,
    userName: string,
    emailId: string,
    fullName: string,
    role: string,
    createdDate: Date,
    password: number,
    projectName: string,
    refreshToken: string,
    refreshTokenExpiryTime: Date
}

export type CollegeUserResponse = {
    message: string;
    result: boolean;
    data: CollegeUser[];
}