import type { CVData } from "../types/cv";
import { createEmptyCV } from "./initialCV";

export function createTemplatePreviewCV(
  currentCV: CVData,
  templateId: string,
): CVData {
  const emptyCV = createEmptyCV();

  const sampleCV: CVData = {
    ...emptyCV,

    personalInfo: {
      ...emptyCV.personalInfo,
      fullName: "Alex Morgan",
      jobTitle: "Product Designer",
      email: "alex.morgan@email.com",
      phone: "+84 912 345 678",
      address: "Ho Chi Minh City, Vietnam",
      website: "alexmorgan.com",
      linkedIn: "linkedin.com/in/alexmorgan",
      avatar: "sample-avatar.png",
      summary:
        "Creative and detail-oriented Product Designer with experience in creating user-centered digital products. Passionate about solving problems through thoughtful design.",
    },

    experiences: [
      {
        id: "sample-exp-1",
        company: "Creative Studio",
        position: "Senior Product Designer",
        location: "Ho Chi Minh City",
        startDate: "2022-01",
        endDate: "",
        isCurrent: true,
        description:
          "Led product design initiatives and collaborated with cross-functional teams to improve user experience.\n\n- Designed user interfaces for web and mobile applications.\n- Improved product usability through user research.\n- Collaborated with developers to deliver design solutions.",
        employmentType: "Full-time",
        achievements: [
          "Improved user engagement through better product experiences.",
          "Established a consistent design system.",
        ],
      },
      {
        id: "sample-exp-2",
        company: "Digital Agency",
        position: "UI/UX Designer",
        location: "Ho Chi Minh City",
        startDate: "2020-03",
        endDate: "2021-12",
        isCurrent: false,
        description:
          "Created wireframes, prototypes, and visual designs for various digital products.",
      },
    ],

    educations: [
      {
        id: "sample-edu-1",
        school: "University of Technology",
        degree: "Bachelor",
        fieldOfStudy: "Graphic and Digital Design",
        location: "Ho Chi Minh City",
        startDate: "2016",
        endDate: "2020",
        description:
          "Focused on visual communication, interaction design, and digital media.",
        grade: "Excellent",
        activities: "Design Club",
      },
    ],

    skills: [
      {
        id: "sample-skill-1",
        category: "Design",
        items: "UI/UX Design, User Research, Wireframing",
        level: "Advanced",
      },
      {
        id: "sample-skill-2",
        category: "Tools",
        items: "Figma, Adobe Photoshop, Illustrator",
        level: "Advanced",
      },
      {
        id: "sample-skill-3",
        category: "Development",
        items: "HTML, CSS, Basic JavaScript",
        level: "Intermediate",
      },
    ],

    projects: [
      {
        id: "sample-project-1",
        name: "E-commerce Mobile App",
        role: "Product Designer",
        url: "https://example.com",
        startDate: "2023-01",
        endDate: "2023-06",
        description:
          "Designed a mobile shopping experience focused on usability and conversion.",
        technologies: ["Figma", "Prototyping", "User Research"],
        teamSize: 5,
      },
    ],

    languages: [
      {
        id: "sample-language-1",
        name: "Vietnamese",
        level: "Native",
      },
      {
        id: "sample-language-2",
        name: "English",
        level: "Professional",
      },
    ],

    settings: {
      ...emptyCV.settings,
      ...currentCV.settings,
      templateId,
    },
  };

  const hasUserContent =
    Boolean(currentCV.personalInfo.fullName.trim()) ||
    Boolean(currentCV.personalInfo.jobTitle.trim()) ||
    Boolean(currentCV.personalInfo.summary.trim()) ||
    currentCV.experiences.length > 0 ||
    currentCV.educations.length > 0 ||
    currentCV.skills.length > 0 ||
    currentCV.projects.length > 0;

  if (!hasUserContent) {
    return sampleCV;
  }

  return {
    ...currentCV,
    settings: {
      ...currentCV.settings,
      templateId,
    },
  };
}
