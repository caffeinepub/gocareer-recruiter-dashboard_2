import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Candidate, Interview, JobPosting, UserProfile } from "../backend";
import { useActor } from "./useActor";

export function useJobPostings() {
  const { actor, isFetching } = useActor();
  return useQuery<JobPosting[]>({
    queryKey: ["jobPostings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllJobPostings();
    },
    enabled: !!actor && !isFetching,
    initialData: [],
  });
}

export function useCandidates() {
  const { actor, isFetching } = useActor();
  return useQuery<Candidate[]>({
    queryKey: ["candidates"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCandidatesSorted();
    },
    enabled: !!actor && !isFetching,
    initialData: [],
  });
}

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpcomingInterviews() {
  const { actor, isFetching } = useActor();
  return useQuery<Interview[]>({
    queryKey: ["upcomingInterviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUpcomingInterviews(BigInt(Date.now()));
    },
    enabled: !!actor && !isFetching,
    initialData: [],
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}
