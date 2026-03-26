import { InterviewType, PipelineStage } from "./backend";

export const HUMAN_PHOTOS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face",
];

export const TESTIMONIAL_PHOTO =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face";

export type JobStatus = "Active" | "Review" | "Closed" | "Draft";

export interface MockJob {
  id: string;
  title: string;
  department: string;
  location: string;
  applicants: number;
  status: JobStatus;
  postedDate: string;
  description: string;
  salaryRange: string;
}

export interface MockCandidate {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  stage: PipelineStage;
  appliedDate: string;
  photo: string;
  jobId: string;
}

export interface MockMessage {
  id: string;
  candidateId: string;
  candidateName: string;
  candidatePhoto: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: { text: string; fromRecruiter: boolean; time: string }[];
}

export interface MockInterview {
  id: string;
  time: string;
  candidateName: string;
  candidatePhoto: string;
  jobTitle: string;
  type: InterviewType;
  interviewer: string;
}

export const mockJobs: MockJob[] = [
  {
    id: "j1",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    applicants: 42,
    status: "Active",
    postedDate: "Mar 15, 2026",
    description: "Build world-class UI with React & TypeScript.",
    salaryRange: "$140k–$180k",
  },
  {
    id: "j2",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    applicants: 28,
    status: "Active",
    postedDate: "Mar 18, 2026",
    description: "Shape the product vision and UX experience.",
    salaryRange: "$120k–$150k",
  },
  {
    id: "j3",
    title: "Backend Engineer (Go)",
    department: "Engineering",
    location: "New York, NY",
    applicants: 35,
    status: "Review",
    postedDate: "Mar 10, 2026",
    description: "Design and build high-performance APIs.",
    salaryRange: "$145k–$185k",
  },
  {
    id: "j4",
    title: "Data Scientist",
    department: "Analytics",
    location: "Remote",
    applicants: 19,
    status: "Active",
    postedDate: "Mar 20, 2026",
    description: "Turn data into actionable insights.",
    salaryRange: "$130k–$165k",
  },
  {
    id: "j5",
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Austin, TX",
    applicants: 14,
    status: "Closed",
    postedDate: "Feb 28, 2026",
    description: "Maintain and scale cloud infrastructure.",
    salaryRange: "$135k–$170k",
  },
  {
    id: "j6",
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Remote",
    applicants: 31,
    status: "Draft",
    postedDate: "Mar 22, 2026",
    description: "Drive user acquisition and retention campaigns.",
    salaryRange: "$100k–$130k",
  },
];

export const mockCandidates: MockCandidate[] = [
  {
    id: "c1",
    name: "Marcus Johnson",
    role: "Frontend Engineer",
    email: "marcus.j@email.com",
    phone: "+1 (555) 234-5678",
    stage: PipelineStage.applied,
    appliedDate: "Mar 20, 2026",
    photo: HUMAN_PHOTOS[0],
    jobId: "j1",
  },
  {
    id: "c2",
    name: "Sophia Chen",
    role: "Product Designer",
    email: "sophia.c@email.com",
    phone: "+1 (555) 345-6789",
    stage: PipelineStage.screening,
    appliedDate: "Mar 18, 2026",
    photo: HUMAN_PHOTOS[1],
    jobId: "j2",
  },
  {
    id: "c3",
    name: "Ryan Mitchell",
    role: "Backend Engineer",
    email: "ryan.m@email.com",
    phone: "+1 (555) 456-7890",
    stage: PipelineStage.interview,
    appliedDate: "Mar 12, 2026",
    photo: HUMAN_PHOTOS[2],
    jobId: "j3",
  },
  {
    id: "c4",
    name: "Aisha Williams",
    role: "Data Scientist",
    email: "aisha.w@email.com",
    phone: "+1 (555) 567-8901",
    stage: PipelineStage.offer,
    appliedDate: "Mar 8, 2026",
    photo: HUMAN_PHOTOS[3],
    jobId: "j4",
  },
  {
    id: "c5",
    name: "James Parker",
    role: "DevOps Engineer",
    email: "james.p@email.com",
    phone: "+1 (555) 678-9012",
    stage: PipelineStage.hired,
    appliedDate: "Mar 1, 2026",
    photo: HUMAN_PHOTOS[4],
    jobId: "j5",
  },
  {
    id: "c6",
    name: "Luna Rodriguez",
    role: "UX Designer",
    email: "luna.r@email.com",
    phone: "+1 (555) 789-0123",
    stage: PipelineStage.applied,
    appliedDate: "Mar 21, 2026",
    photo: HUMAN_PHOTOS[5],
    jobId: "j2",
  },
  {
    id: "c7",
    name: "Daniel Kim",
    role: "Full Stack Developer",
    email: "daniel.k@email.com",
    phone: "+1 (555) 890-1234",
    stage: PipelineStage.screening,
    appliedDate: "Mar 17, 2026",
    photo: HUMAN_PHOTOS[6],
    jobId: "j1",
  },
  {
    id: "c8",
    name: "Priya Patel",
    role: "Marketing Manager",
    email: "priya.p@email.com",
    phone: "+1 (555) 901-2345",
    stage: PipelineStage.interview,
    appliedDate: "Mar 14, 2026",
    photo: HUMAN_PHOTOS[7],
    jobId: "j6",
  },
];

export const mockMessages: MockMessage[] = [
  {
    id: "m1",
    candidateId: "c1",
    candidateName: "Marcus Johnson",
    candidatePhoto: HUMAN_PHOTOS[0],
    lastMessage: "Thanks for the interview! I'm very excited about the role.",
    timestamp: "10:32 AM",
    unread: true,
    messages: [
      {
        text: "Hi Marcus, I reviewed your application for the Frontend Engineer role. Very impressive portfolio!",
        fromRecruiter: true,
        time: "Yesterday 3:15 PM",
      },
      {
        text: "Thank you so much! I'd love to discuss further.",
        fromRecruiter: false,
        time: "Yesterday 4:00 PM",
      },
      {
        text: "We'd like to schedule a technical interview. Does Thursday at 2pm work?",
        fromRecruiter: true,
        time: "Yesterday 4:30 PM",
      },
      {
        text: "Thanks for the interview! I'm very excited about the role.",
        fromRecruiter: false,
        time: "10:32 AM",
      },
    ],
  },
  {
    id: "m2",
    candidateId: "c3",
    candidateName: "Ryan Mitchell",
    candidatePhoto: HUMAN_PHOTOS[2],
    lastMessage: "I'll send over my references by end of day.",
    timestamp: "9:15 AM",
    unread: true,
    messages: [
      {
        text: "Hi Ryan, your interview with the team went great. We'd love to move forward.",
        fromRecruiter: true,
        time: "Yesterday 2:00 PM",
      },
      {
        text: "That's amazing to hear! What are the next steps?",
        fromRecruiter: false,
        time: "Yesterday 2:45 PM",
      },
      {
        text: "We'll need your references and then we'll make a decision by Friday.",
        fromRecruiter: true,
        time: "Yesterday 3:00 PM",
      },
      {
        text: "I'll send over my references by end of day.",
        fromRecruiter: false,
        time: "9:15 AM",
      },
    ],
  },
  {
    id: "m3",
    candidateId: "c4",
    candidateName: "Aisha Williams",
    candidatePhoto: HUMAN_PHOTOS[3],
    lastMessage: "I have a few questions about the offer package.",
    timestamp: "Yesterday",
    unread: false,
    messages: [
      {
        text: "Aisha, we're thrilled to extend you an offer for the Data Scientist position!",
        fromRecruiter: true,
        time: "Yesterday 11:00 AM",
      },
      {
        text: "I have a few questions about the offer package.",
        fromRecruiter: false,
        time: "Yesterday 1:00 PM",
      },
    ],
  },
  {
    id: "m4",
    candidateId: "c2",
    candidateName: "Sophia Chen",
    candidatePhoto: HUMAN_PHOTOS[1],
    lastMessage: "Looking forward to the design exercise!",
    timestamp: "Mar 23",
    unread: false,
    messages: [
      {
        text: "Hi Sophia, we'd like to send you a small design exercise as part of the process.",
        fromRecruiter: true,
        time: "Mar 23 10:00 AM",
      },
      {
        text: "Looking forward to the design exercise!",
        fromRecruiter: false,
        time: "Mar 23 11:30 AM",
      },
    ],
  },
];

export const mockInterviews: MockInterview[] = [
  {
    id: "i1",
    time: "9:00 AM",
    candidateName: "Ryan Mitchell",
    candidatePhoto: HUMAN_PHOTOS[2],
    jobTitle: "Backend Engineer (Go)",
    type: InterviewType.video,
    interviewer: "Alex Thompson",
  },
  {
    id: "i2",
    time: "11:30 AM",
    candidateName: "Priya Patel",
    candidatePhoto: HUMAN_PHOTOS[7],
    jobTitle: "Growth Marketing Manager",
    type: InterviewType.phone,
    interviewer: "Sarah Jenkins",
  },
  {
    id: "i3",
    time: "2:00 PM",
    candidateName: "Daniel Kim",
    candidatePhoto: HUMAN_PHOTOS[6],
    jobTitle: "Senior Frontend Engineer",
    type: InterviewType.inPerson,
    interviewer: "Mike Chen",
  },
  {
    id: "i4",
    time: "4:30 PM",
    candidateName: "Marcus Johnson",
    candidatePhoto: HUMAN_PHOTOS[0],
    jobTitle: "Senior Frontend Engineer",
    type: InterviewType.video,
    interviewer: "Sarah Jenkins",
  },
];
