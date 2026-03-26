import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Types, Constants and Compare Functions
  module Job {
    public type PipelineStage = {
      #applied;
      #screening;
      #interview;
      #offer;
      #hired;
    };

    public type JobPosting = {
      title : Text;
      description : Text;
      location : Text;
      salaryRange : Text;
    };

    public type Candidate = {
      name : Text;
      email : Text;
      phone : Text;
      jobId : Text;
      pipelineStage : PipelineStage;
    };

    public func compareByEmail(candidate1 : Candidate, candidate2 : Candidate) : Order.Order {
      Text.compare(candidate1.email, candidate2.email);
    };

    public type Interview = {
      candidateId : Text;
      interviewTime : Int;
      interviewType : InterviewType;
    };

    public type InterviewType = {
      #phone;
      #inPerson;
      #video;
    };
  };

  // User Profile Type
  public type UserProfile = {
    name : Text;
    email : Text;
    role : Text;
  };

  // Authentication System with Role-Based Access Control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Persistent Storage
  let jobs = Map.empty<Text, Job.JobPosting>();
  let candidates = Map.empty<Text, Job.Candidate>();
  let messages = Map.empty<Text, [Text]>();
  let interviews = Map.empty<Text, Job.Interview>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Job Posting Management
  public shared ({ caller }) func createJobPosting(jobId : Text, job : Job.JobPosting) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create job postings");
    };
    jobs.add(jobId, job);
  };

  public query ({ caller }) func getAllJobPostings() : async [Job.JobPosting] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view job postings");
    };
    jobs.values().toArray();
  };

  // Candidate Management
  public shared ({ caller }) func applyForJob(candidateId : Text, candidate : Job.Candidate) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add candidates");
    };
    candidates.add(candidateId, candidate);
  };

  public query ({ caller }) func getCandidatesByJob(jobId : Text) : async [Job.Candidate] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view candidates");
    };
    candidates.values().toArray().filter(func(c) { c.jobId == jobId });
  };

  public query ({ caller }) func getAllCandidatesSorted() : async [Job.Candidate] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view candidates");
    };
    candidates.values().toArray().sort(Job.compareByEmail);
  };

  // Messaging
  public shared ({ caller }) func sendMessage(candidateId : Text, message : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };
    switch (messages.get(candidateId)) {
      case (null) { messages.add(candidateId, [message]) };
      case (?existingMessages) { messages.add(candidateId, existingMessages.concat([message])) };
    };
  };

  public query ({ caller }) func getMessages(candidateId : Text) : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view messages");
    };
    switch (messages.get(candidateId)) {
      case (null) { [] };
      case (?msgs) { msgs };
    };
  };

  // Interview Scheduling
  public shared ({ caller }) func scheduleInterview(interviewId : Text, interview : Job.Interview) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can schedule interviews");
    };
    interviews.add(interviewId, interview);
  };

  public query ({ caller }) func getUpcomingInterviews(currentTime : Int) : async [Job.Interview] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view interviews");
    };
    interviews.values().toArray().filter(func(i) { i.interviewTime > currentTime });
  };
};
