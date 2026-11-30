import type { Entity } from "./professional-content";

const profile = "profile:positionnement";

const experience: Entity<"experience">[] = [
  {
    kind: "experience",
    id: "experience:gendarmerie-nationale",
    status: "approved",
    period: { start: 2025, end: null },
    role: { fr: "Ingénieur logiciel" },
    technologies: ["React.js", "Python", "GitLab CI/CD"],
    copy: {
      fr: {
        status: "approved",
        title: "Gendarmerie nationale",
        paragraphs: [
          "Développement d'une application de gestion de données de masse dans un environnement institutionnel exigeant.",
          "Au-delà du développement FullStack, je participe aux choix d'architecture, à la conception des chaînes CI/CD et à l'industrialisation des processus de développement.",
          "Je contribue également à l'introduction des pratiques agentiques au sein de l'équipe, avec une démarche de recherche et d'expérimentation autour du développement assisté par intelligence artificielle.",
        ],
        sections: [
          {
            title: "Domaines d'intervention",
            items: [
              "développement logiciel, architecture, industrialisation, IA agentique et accompagnement technique.",
            ],
          },
          {
            title: "Architecture et CI/CD",
            items: [
              "Participation à la conception architecturale.",
              "Conception des pipelines GitLab CI/CD.",
            ],
          },
          {
            title: "Pratiques agentiques",
            items: [
              "Introduction des pratiques agentiques dans l’équipe.",
              "Recherche et développement sur les processus de développement assistés par IA.",
            ],
          },
          {
            title: "Contribution à l’équipe",
            items: [
              "Contribution informelle au pilotage technique.",
              "Accompagnement technique ponctuel des développeurs.",
            ],
          },
        ],
      },
    },
    related: [
      profile,
      "expertise:architecture-logicielle",
      "expertise:ia-agentique",
    ],
  },
  {
    kind: "experience",
    id: "experience:armee-air-espace",
    status: "approved",
    period: { start: 2021, end: 2025 },
    role: { fr: "Ingénieur R&D / Officier sous contrat" },
    technologies: [
      "React",
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "Docker",
      "Ansible",
      "GitLab CI/CD",
      "Bash",
    ],
    copy: {
      fr: {
        status: "approved",
        title: "Armée de l’air et de l’espace",
        paragraphs: [
          "Conception et réalisation d'une application métier en partant d'un besoin utilisateur, en tant qu'unique développeur du projet.",
          "Cette expérience m'a permis d'intervenir sur l'ensemble du cycle projet : recueil des besoins, rédaction des spécifications, conception de l'architecture, développement, industrialisation et mise en production.",
          "Elle a constitué une étape déterminante dans mon évolution vers le pilotage technique et la prise de responsabilités sur un projet logiciel.",
        ],
        sections: [
          {
            title: "Domaines d'intervention",
            items: [
              "pilotage opérationnel, architecture, développement FullStack et DevOps.",
            ],
          },
          {
            title: "Besoins et pilotage",
            items: [
              "Pilotage opérationnel du projet.",
              "Recueil direct des besoins auprès des utilisateurs.",
              "Rédaction des spécifications fonctionnelles et techniques.",
            ],
          },
          {
            title: "Architecture et mise en production",
            items: [
              "Conception complète de l’application à partir de zéro.",
              "Conception et évolution de l’architecture.",
              "Conception de la chaîne CI/CD et mise en production.",
            ],
          },
        ],
      },
    },
    related: [
      profile,
      "expertise:architecture-logicielle",
      "expertise:pilotage-technique",
    ],
  },
  {
    kind: "experience",
    id: "experience:elee",
    status: "approved",
    period: { start: 2021, end: 2021 },
    role: { fr: "Développeur FullStack" },
    technologies: ["Vue.js", "Laravel"],
    copy: {
      fr: {
        status: "approved",
        title: "Elée",
        paragraphs: [
          "Participation au développement d'une solution SaaS dédiée au calcul des licences logicielles pour les TPE et PME.",
          "Intégré à une équipe de quatre personnes, j'ai contribué à l'évolution d'une architecture existante et assuré un rôle informel de référent sur les problématiques frontend.",
        ],
      },
    },
    related: [profile, "expertise:fullstack"],
  },
  {
    kind: "experience",
    id: "experience:vitis",
    status: "approved",
    period: { start: 2017, end: 2021 },
    role: { fr: "Développeur web" },
    contract: { fr: "Alternance puis CDD" },
    technologies: ["React.js", "Redux", "PHP", "Bootstrap"],
    copy: {
      fr: {
        status: "approved",
        title: "VITIS",
        paragraphs: [
          "Maintenance et développement du site web dans le secteur des télécommunications.",
          "Une expérience qui m'a permis de confronter les besoins techniques aux enjeux marketing, en collaborant directement avec les équipes métier.",
        ],
        sections: [{ title: "Équipe", items: ["Équipe de deux personnes."] }],
      },
    },
    related: [profile],
  },
  {
    kind: "experience",
    id: "experience:leaseplan",
    status: "approved",
    period: { start: 2016, end: 2017 },
    role: { fr: "Développeur web" },
    contract: { fr: "Stage puis alternance" },
    technologies: ["AngularJS", "Java", "Spring", "JHipster"],
    copy: {
      fr: {
        status: "approved",
        title: "LeasePlan",
        paragraphs: [
          "Première expérience professionnelle dans le développement applicatif, en stage puis en alternance.",
          "Découverte du développement en entreprise et des architectures applicatives autour de Java, Spring et AngularJS.",
        ],
      },
    },
    related: [profile],
  },
];

const education: Entity<"education">[] = [
  {
    kind: "education",
    id: "education:expert-digital-marketing",
    status: "approved",
    period: { start: 2019, end: 2020 },
    institution: { fr: "Digital School of Paris" },
    copy: {
      fr: { status: "approved", title: "Mastère Expert Digital Marketing" },
    },
    related: [],
  },
  {
    kind: "education",
    id: "education:chef-projet-digital",
    status: "approved",
    period: { start: 2017, end: 2019 },
    institution: { fr: "Digital School of Paris" },
    copy: {
      fr: { status: "approved", title: "Mastère Chef de projet digital" },
    },
    related: [],
  },
  {
    kind: "education",
    id: "education:bts-sio",
    status: "approved",
    period: { start: 2015, end: 2017 },
    institution: { fr: "IMCP" },
    copy: { fr: { status: "approved", title: "BTS SIO" } },
    related: [],
  },
  {
    kind: "education",
    id: "education:apprentissage-autodidacte",
    status: "approved",
    outcome: "self-taught",
    copy: { fr: { status: "approved", title: "Apprentissage autodidacte" } },
    related: [],
  },
];

const interests: Entity<"interest">[] = [
  ["tennis", "Tennis et engagement associatif"],
  ["finance", "Finance"],
  ["intelligence-artificielle", "Intelligence artificielle"],
  ["nouvelles-technologies", "Nouvelles technologies"],
  ["culture-fantastique", "Culture fantastique et Le Seigneur des anneaux"],
].map(([id, title]) => ({
  kind: "interest",
  id: `interest:${id}`,
  status: "approved",
  copy: { fr: { status: "approved", title } },
  related: [],
}));

export const careerContent: readonly Entity[] = [
  ...experience,
  ...education,
  ...interests,
];
