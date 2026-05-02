import type { VoterType, ProcessStep, QuickLink, SuggestionCard } from '../types';

export const VOTER_TYPES: VoterType[] = [
  {
    icon: "🌱",
    label: "First-Time Voter",
    query: "I am voting for the first time in India. Guide me step by step from the beginning."
  },
  {
    icon: "🔄",
    label: "Existing Voter",
    query: "I have voted before but want to update my voter ID details or address."
  },
  {
    icon: "✈️",
    label: "NRI Voter",
    query: "I am an NRI (Non-Resident Indian). How can I register and vote in Indian elections?"
  },
  {
    icon: "🎓",
    label: "Student Voter",
    query: "I am a student living away from home. How do I register to vote at my college address?"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  { n: 1, label: "Eligibility Check",   query: "Explain voter eligibility criteria in India in simple steps." },
  { n: 2, label: "Voter Registration",  query: "How do I register as a voter in India using the NVSP portal or Voter Helpline App?" },
  { n: 3, label: "Verify Voter List",   query: "How do I verify and check my name in the voter list?" },
  { n: 4, label: "Get Voter ID (EPIC)", query: "How do I apply for and get my Voter ID card (EPIC) in India?" },
  { n: 5, label: "Election Day",        query: "What happens on election day? What should I do at the polling booth?" },
  { n: 6, label: "EVM & Voting",        query: "How does the EVM and VVPAT work during Indian elections?" },
  { n: 7, label: "Counting & Results",  query: "How are votes counted and results officially declared in Indian elections?" }
];

export const QUICK_LINKS: QuickLink[] = [
  { icon: "🌐", label: "NVSP Portal Guide",         query: "What is the NVSP portal? How do I use it to register or update my voter details?" },
  { icon: "📱", label: "Voter Helpline 1950",        query: "How do I use the Voter Helpline App and the 1950 voter helpline number?" },
  { icon: "📋", label: "Form 6 — New Registration",  query: "What is Form 6? When and how do I fill it for new voter registration?" },
  { icon: "📄", label: "Documents Required",         query: "What documents do I need to register as a voter in India? Give me a complete list." }
];

export const SUGGESTION_CARDS: SuggestionCard[] = [
  {
    icon: "🗳️",
    title: "How do I register to vote?",
    query: "How do I register as a voter in India using the NVSP portal or Voter Helpline App?"
  },
  {
    icon: "📋",
    title: "What documents do I need?",
    query: "What documents do I need to register as a voter in India? Give me a complete list."
  },
  {
    icon: "🏛️",
    title: "What happens on election day?",
    query: "What happens on election day? What should I do at the polling booth?"
  },
  {
    icon: "🔍",
    title: "How to check voter list?",
    query: "How do I verify and check my name in the voter list?"
  }
];

export const WELCOME_MESSAGE = `Jai Hind! Welcome to VoteSmart India

I am your personal guide to understanding Indian elections. I can help you with:

Step 1: Voter Registration — How to register on NVSP portal
Step 2: Eligibility Check — Age, citizenship requirements
Step 3: Election Day Guide — What to do at polling booth
Step 4: EVM & VVPAT — How voting machines work
Step 5: Results & Counting — How winners are declared

Would you like to start with voter registration, or do you have a specific question about the Indian election process?`;
