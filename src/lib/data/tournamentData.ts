/**
 * Tournament data store
 * This file contains all the information about the tournament that can be easily modified
 * for different tournaments.
 */

export interface TournamentData {
  name: string;
  date: string;
  time: string;
  location: {
    name: string;
    address: string;
    coordinates: { lat: number; lng: number };
  };
  format: string;
  pricing: {
    individual: number;
    foursome: number;
    dinnerOnly: number;
    sponsorships: Array<{ name: string; price: number; description: string }>;
  };
  charity: {
    name: string;
    description: string;
    website: string;
    logo?: string;
  };
  timeline: Array<{ time: string; event: string }>;
  contact: {
    email: string;
    phone: string;
  };
}

const tournamentData: TournamentData = {
  name: "Charity Golf Tournament",
  date: "June 15, 2026",
  time: "12:00 PM EST",
  location: {
    name: "Chestnut Hill Country Club",
    address: "123 Golf Course Road, Anytown, USA",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  format: "18-Hole Scramble",
  pricing: {
    individual: 150,
    foursome: 550,
    dinnerOnly: 40,
    sponsorships: [
      {
        name: "Hole Sponsor",
        price: 500,
        description:
          "Tee box signage with company logo and recognition in tournament program",
      },
      {
        name: "Corporate Sponsor",
        price: 2500,
        description:
          "Four player registrations, three hole sponsorships, and company logo on tournament materials",
      },
      {
        name: "Premium Sponsor",
        price: 5000,
        description:
          "Eight player registrations, six hole sponsorships, and prominent logo on all marketing materials",
      },
    ],
  },
  charity: {
    name: "Kate's Krew",
    description:
      "Supporting research for rare diseases like Rhabdomyosarcoma through Dr. Brian Van Tine's research at Siteman Cancer Center.",
    website: "https://wustl.advancementform.com/campaign/kateskrew",
    logo: "/circular-ibm-buffalo-logo.jpg",
  },
  timeline: [
    { time: "11:00 AM", event: "Check-in & Registration" },
    { time: "12:00 PM", event: "Shotgun Start" },
    { time: "5:00 PM", event: "Awards Ceremony & Dinner" },
  ],
  contact: {
    email: "golf@example.org",
    phone: "(555) 123-4567",
  },
};

export default tournamentData;
