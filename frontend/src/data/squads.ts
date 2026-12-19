import type { PlayerRole } from '@/types';

export interface SquadMember {
  name: string;
  role: PlayerRole;
  nationality: 'Indian' | 'Overseas';
  isCaptain?: boolean;
  playerSlug?: string;
}

/**
 * Latest post-auction IPL 2027 squads following the December 16, 2026 Goa mini-auction
 * and official pre-season trades (reflecting live iplt20.com leadership & verified trade news).
 */
export const TEAM_SQUADS: Record<string, SquadMember[]> = {
  CSK: [
    // Wicketkeepers
    { name: 'Sanju Samson', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Urvil Patel', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Kartik Sharma', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    // Batters
    { name: 'Ruturaj Gaikwad', role: 'Batter', nationality: 'Indian', isCaptain: true },
    { name: 'Ayush Mhatre', role: 'Batter', nationality: 'Indian' },
    { name: 'Sarfaraz Khan', role: 'Batter', nationality: 'Indian' },
    { name: 'Dewald Brevis', role: 'Batter', nationality: 'Overseas' },
    { name: 'Nitish Rana', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Shivam Dube', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Jack Edwards', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Jamie Overton', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Shreyas Gopal', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Prashant Veer', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Ramakrishna Ghosh', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Daksh Kamra', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Nathan Smith', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Samant Jakhar', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Avesh Khan', role: 'Bowler', nationality: 'Indian' },
    { name: 'Tushar Deshpande', role: 'Bowler', nationality: 'Indian' },
    { name: 'Rahul Chahar', role: 'Bowler', nationality: 'Indian' },
    { name: 'Anshul Kamboj', role: 'Bowler', nationality: 'Indian' },
    { name: 'Mukesh Choudhary', role: 'Bowler', nationality: 'Indian' },
    { name: 'Gurjapneet Singh', role: 'Bowler', nationality: 'Indian' },
    { name: 'Noor Ahmad', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Akeal Hosein', role: 'Bowler', nationality: 'Overseas' },
  ],
  MI: [
    // Wicketkeepers
    { name: 'Quinton de Kock', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Ryan Rickelton', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    // Batters
    { name: 'Rohit Sharma', role: 'Batter', nationality: 'Indian', isCaptain: true, playerSlug: 'rohit-sharma' },
    { name: 'Suryakumar Yadav', role: 'Batter', nationality: 'Indian', playerSlug: 'suryakumar-yadav' },
    { name: 'Tilak Varma', role: 'Batter', nationality: 'Indian' },
    { name: 'Sherfane Rutherford', role: 'Batter', nationality: 'Overseas' },
    { name: 'Krish Bhagat', role: 'Batter', nationality: 'Indian' },
    { name: 'Rahul Kumar', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Naman Dhir', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Shardul Thakur', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Raj Angad Bawa', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Mitchell Santner', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Will Jacks', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Corbin Bosch', role: 'All-Rounder', nationality: 'Overseas' },
    // Bowlers
    { name: 'Jasprit Bumrah', role: 'Bowler', nationality: 'Indian', playerSlug: 'jasprit-bumrah' },
    { name: 'Arshdeep Singh', role: 'Bowler', nationality: 'Indian' },
    { name: 'Matheesha Pathirana', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Ashwani Kumar', role: 'Bowler', nationality: 'Indian' },
    { name: 'Raghu Sharma', role: 'Bowler', nationality: 'Indian' },
    { name: 'Jhathavedh Subramanyan', role: 'Bowler', nationality: 'Indian' },
    { name: 'Divyansh Joshi', role: 'Bowler', nationality: 'Indian' },
    { name: 'Kartik Yadav', role: 'Bowler', nationality: 'Indian' },
    { name: 'Navpreet Singh', role: 'Bowler', nationality: 'Indian' },
  ],
  RCB: [
    // Wicketkeepers
    { name: 'Phil Salt', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Jitesh Sharma', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Jordan Cox', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    // Batters
    { name: 'Virat Kohli', role: 'Batter', nationality: 'Indian', playerSlug: 'virat-kohli' },
    { name: 'Rajat Patidar', role: 'Batter', nationality: 'Indian', isCaptain: true },
    { name: 'Devdutt Padikkal', role: 'Batter', nationality: 'Indian' },
    { name: 'Tim David', role: 'Batter', nationality: 'Overseas' },
    { name: 'Jacob Bethell', role: 'Batter', nationality: 'Overseas' },
    { name: 'Venkatesh Iyer', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Krunal Pandya', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Bhuvneshwar Kumar', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Romario Shepherd', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Swapnil Singh', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Josh Hazlewood', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Yash Dayal', role: 'Bowler', nationality: 'Indian' },
    { name: 'Suyash Sharma', role: 'Bowler', nationality: 'Indian' },
    { name: 'Rasikh Dar', role: 'Bowler', nationality: 'Indian' },
    { name: 'Nuwan Thushara', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Jacob Duffy', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Vicky Ostwal', role: 'Bowler', nationality: 'Indian' },
    { name: 'Kanishk Chouhan', role: 'Bowler', nationality: 'Indian' },
  ],
  KKR: [
    // Wicketkeepers
    { name: 'Finn Allen', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Tim Seifert', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    // Batters
    { name: 'Ajinkya Rahane', role: 'Batter', nationality: 'Indian', isCaptain: true },
    { name: 'Rinku Singh', role: 'Batter', nationality: 'Indian' },
    { name: 'Nehal Wadhera', role: 'Batter', nationality: 'Indian' },
    { name: 'Dan Lawrence', role: 'Batter', nationality: 'Overseas' },
    { name: 'Angkrish Raghuvanshi', role: 'Batter', nationality: 'Indian' },
    { name: 'Rahul Tripathi', role: 'Batter', nationality: 'Indian' },
    { name: 'Manish Pandey', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Ben Stokes', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Cameron Green', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Sunil Narine', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Rovman Powell', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Ramandeep Singh', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Anukul Roy', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Varun Chakaravarthy', role: 'Bowler', nationality: 'Indian' },
    { name: 'Harshit Rana', role: 'Bowler', nationality: 'Indian' },
    { name: 'Vaibhav Arora', role: 'Bowler', nationality: 'Indian' },
    { name: 'Umran Malik', role: 'Bowler', nationality: 'Indian' },
    { name: 'Mustafizur Rahman', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Kartik Tyagi', role: 'Bowler', nationality: 'Indian' },
  ],
  SRH: [
    // Wicketkeepers
    { name: 'Heinrich Klaasen', role: 'Wicketkeeper-Batter', nationality: 'Overseas', playerSlug: 'heinrich-klaasen' },
    { name: 'Ishan Kishan', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Salil Arora', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    // Batters
    { name: 'Abhishek Sharma', role: 'Batter', nationality: 'Indian' },
    { name: 'Nitish Kumar Reddy', role: 'Batter', nationality: 'Indian' },
    { name: 'Liam Livingstone', role: 'Batter', nationality: 'Overseas' },
    { name: 'Kamindu Mendis', role: 'Batter', nationality: 'Overseas' },
    { name: 'Aniket Verma', role: 'Batter', nationality: 'Indian' },
    { name: 'Bailapudi Yeswanth', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Pat Cummins', role: 'All-Rounder', nationality: 'Overseas', isCaptain: true },
    { name: 'Brydon Carse', role: 'All-Rounder', nationality: 'Overseas' },
    // Bowlers
    { name: 'Shivam Mavi', role: 'Bowler', nationality: 'Indian' },
    { name: 'Eshan Malinga', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Harsh Dubey', role: 'Bowler', nationality: 'Indian' },
    { name: 'David Payne', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Sakib Hussain', role: 'Bowler', nationality: 'Indian' },
    { name: 'Praful Hinge', role: 'Bowler', nationality: 'Indian' },
  ],
  RR: [
    // Wicketkeepers
    { name: 'Dhruv Jurel', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Donovan Ferreira', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Lhuan-dre Pretorius', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    // Batters
    { name: 'Riyan Parag', role: 'Batter', nationality: 'Indian', isCaptain: true },
    { name: 'Yashasvi Jaiswal', role: 'Batter', nationality: 'Indian' },
    { name: 'Vaibhav Sooryavanshi', role: 'Batter', nationality: 'Indian', playerSlug: 'vaibhav-sooryavanshi' },
    { name: 'Shubham Dubey', role: 'Batter', nationality: 'Indian' },
    { name: 'Pukhraj Mann', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Ravindra Jadeja', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Dasun Shanaka', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'James Coles', role: 'All-Rounder', nationality: 'Overseas' },
    // Bowlers
    { name: 'Jofra Archer', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Mohammed Shami', role: 'Bowler', nationality: 'Indian' },
    { name: 'Ravi Bishnoi', role: 'Bowler', nationality: 'Indian' },
    { name: 'Sandeep Sharma', role: 'Bowler', nationality: 'Indian' },
    { name: 'Nahid Rana', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Nandre Burger', role: 'Bowler', nationality: 'Overseas' },
    { name: 'M. Siddharth', role: 'Bowler', nationality: 'Indian' },
    { name: 'Sushant Mishra', role: 'Bowler', nationality: 'Indian' },
    { name: 'JJ Basson', role: 'Bowler', nationality: 'Overseas' },
  ],
  DC: [
    // Wicketkeepers
    { name: 'KL Rahul', role: 'Wicketkeeper-Batter', nationality: 'Indian', isCaptain: true },
    { name: 'Rishabh Pant', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Tristan Stubbs', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    // Batters
    { name: 'David Miller', role: 'Batter', nationality: 'Overseas' },
    { name: 'Prithvi Shaw', role: 'Batter', nationality: 'Indian' },
    { name: 'Sameer Rizvi', role: 'Batter', nationality: 'Indian' },
    { name: 'Ashutosh Sharma', role: 'Batter', nationality: 'Indian' },
    { name: 'Ashwin Hebbar', role: 'Batter', nationality: 'Indian' },
    { name: 'Sahil Parakh', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Axar Patel', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Vipraj Nigam', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Paul Walter', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Madhav Tiwari', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Tripurana Vijay', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Sonny Baker', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Lungi Ngidi', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Mukesh Kumar', role: 'Bowler', nationality: 'Indian' },
    { name: 'Kyle Jamieson', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Jaydev Unadkat', role: 'Bowler', nationality: 'Indian' },
    { name: 'Zeeshan Ansari', role: 'Bowler', nationality: 'Indian' },
    { name: 'Mahli Beardman', role: 'Bowler', nationality: 'Overseas' },
  ],
  PBKS: [
    // Wicketkeepers
    { name: 'Prabhsimran Singh', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Vishnu Vinod', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    // Batters
    { name: 'Shreyas Iyer', role: 'Batter', nationality: 'Indian', isCaptain: true },
    { name: 'Shashank Singh', role: 'Batter', nationality: 'Indian' },
    { name: 'Priyansh Arya', role: 'Batter', nationality: 'Indian' },
    { name: 'Harnoor Pannu', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Hardik Pandya', role: 'All-Rounder', nationality: 'Indian', playerSlug: 'hardik-pandya' },
    { name: 'Marcus Stoinis', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Azmatullah Omarzai', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Harpreet Brar', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Musheer Khan', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Cooper Connolly', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Nikhil Chaudhary', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Trent Boult', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Yuzvendra Chahal', role: 'Bowler', nationality: 'Indian' },
    { name: 'Akash Deep', role: 'Bowler', nationality: 'Indian' },
    { name: 'Vijaykumar Vyshak', role: 'Bowler', nationality: 'Indian' },
    { name: 'Xavier Bartlett', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Yash Thakur', role: 'Bowler', nationality: 'Indian' },
    { name: 'Ben Dwarshuis', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Richard Gleeson', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Gurnoor Singh Brar', role: 'Bowler', nationality: 'Indian' },
  ],
  GT: [
    // Wicketkeepers
    { name: 'Jos Buttler', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Tom Banton', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Anuj Rawat', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    { name: 'Kumar Kushagra', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    // Batters
    { name: 'Shubman Gill', role: 'Batter', nationality: 'Indian', isCaptain: true, playerSlug: 'shubman-gill' },
    { name: 'B Sai Sudharsan', role: 'Batter', nationality: 'Indian', playerSlug: 'sai-sudharsan' },
    { name: 'Glenn Phillips', role: 'Batter', nationality: 'Overseas' },
    // All-Rounders
    { name: 'Rahul Tewatia', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Washington Sundar', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Suryansh Shedge', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Nishant Sindhu', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Arshad Khan', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Rashid Khan', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Kagiso Rabada', role: 'Bowler', nationality: 'Overseas', playerSlug: 'kagiso-rabada' },
    { name: 'Mohammed Siraj', role: 'Bowler', nationality: 'Indian' },
    { name: 'Prasidh Krishna', role: 'Bowler', nationality: 'Indian', playerSlug: 'prasidh-krishna' },
    { name: 'Harshal Patel', role: 'Bowler', nationality: 'Indian' },
    { name: 'Anrich Nortje', role: 'Bowler', nationality: 'Overseas' },
    { name: 'R. Sai Kishore', role: 'Bowler', nationality: 'Indian' },
    { name: 'Jayant Yadav', role: 'Bowler', nationality: 'Indian' },
    { name: 'Manav Suthar', role: 'Bowler', nationality: 'Indian' },
    { name: 'Ashok Sharma', role: 'Bowler', nationality: 'Indian' },
  ],
  LSG: [
    // Wicketkeepers
    { name: 'Nicholas Pooran', role: 'Wicketkeeper-Batter', nationality: 'Overseas', isCaptain: true },
    { name: 'Josh Inglis', role: 'Wicketkeeper-Batter', nationality: 'Overseas' },
    { name: 'Siddharth Joon', role: 'Wicketkeeper-Batter', nationality: 'Indian' },
    // Batters
    { name: 'Ayush Badoni', role: 'Batter', nationality: 'Indian' },
    { name: 'Aiden Markram', role: 'Batter', nationality: 'Overseas' },
    { name: 'Abdul Samad', role: 'Batter', nationality: 'Indian' },
    { name: 'Uday Saharan', role: 'Batter', nationality: 'Indian' },
    // All-Rounders
    { name: 'Sam Curran', role: 'All-Rounder', nationality: 'Overseas' },
    { name: 'Shahbaz Ahmed', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Arshin Kulkarni', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Arjun Tendulkar', role: 'All-Rounder', nationality: 'Indian' },
    { name: 'Emanjot Singh Chahal', role: 'All-Rounder', nationality: 'Indian' },
    // Bowlers
    { name: 'Kuldeep Yadav', role: 'Bowler', nationality: 'Indian' },
    { name: 'Mayank Yadav', role: 'Bowler', nationality: 'Indian' },
    { name: 'Deepak Chahar', role: 'Bowler', nationality: 'Indian' },
    { name: 'Mohsin Khan', role: 'Bowler', nationality: 'Indian' },
    { name: 'Spencer Johnson', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Dushmantha Chameera', role: 'Bowler', nationality: 'Overseas' },
    { name: 'Digvesh Rathi', role: 'Bowler', nationality: 'Indian' },
    { name: 'Prince Yadav', role: 'Bowler', nationality: 'Indian' },
    { name: 'Akash Singh', role: 'Bowler', nationality: 'Indian' },
  ],
};

export const getSquadByTeamCode = (code: string): SquadMember[] =>
  TEAM_SQUADS[code.toUpperCase()] ?? [];
