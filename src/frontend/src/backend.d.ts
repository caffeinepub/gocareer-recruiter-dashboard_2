import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Interview {
    interviewTime: bigint;
    interviewType: InterviewType;
    candidateId: string;
}
export interface Candidate {
    name: string;
    jobId: string;
    email: string;
    pipelineStage: PipelineStage;
    phone: string;
}
export interface JobPosting {
    title: string;
    description: string;
    salaryRange: string;
    location: string;
}
export interface UserProfile {
    name: string;
    role: string;
    email: string;
}
export enum InterviewType {
    video = "video",
    phone = "phone",
    inPerson = "inPerson"
}
export enum PipelineStage {
    hired = "hired",
    offer = "offer",
    screening = "screening",
    interview = "interview",
    applied = "applied"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    applyForJob(candidateId: string, candidate: Candidate): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createJobPosting(jobId: string, job: JobPosting): Promise<void>;
    getAllCandidatesSorted(): Promise<Array<Candidate>>;
    getAllJobPostings(): Promise<Array<JobPosting>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCandidatesByJob(jobId: string): Promise<Array<Candidate>>;
    getMessages(candidateId: string): Promise<Array<string>>;
    getUpcomingInterviews(currentTime: bigint): Promise<Array<Interview>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    scheduleInterview(interviewId: string, interview: Interview): Promise<void>;
    sendMessage(candidateId: string, message: string): Promise<void>;
}
