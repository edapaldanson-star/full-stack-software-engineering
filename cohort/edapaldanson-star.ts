
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Edapal Danson",
  location: "Turkana West, Kenya",
  goals: [
    "Become a professional software developer",
    "Build websites and business applications",
    "Develop skills in TypeScript and JavaScript"
  ],
  githubUrl: "https://github.com/edapaldanson-star"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
