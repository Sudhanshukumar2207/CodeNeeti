import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import sudhanshuPhoto from "../assets/co-founder.jpeg";
import sunnyPhoto from "../assets/sunny.jpeg";
import vickyPhoto from "../assets/vicky.jpg";
import dhanrajPhoto from "../assets/dhanraj.jpg";
import rishuPhoto from "../assets/rishu.jpg";
import nitishPhoto from "../assets/nitish.jpg";
import nikeePhoto from "../assets/nikee.jpg";
import kesherPhoto from "../assets/kesher.jpg";
import { Reveal, SectionHead, PageHero } from "../components/ui";

const FOUNDERS = [
  {
    name: "Sudhanshu Kumar",
    role: "Co-Founder & CEO",
    photo: sudhanshuPhoto,
    skills: ["Leadership", "Strategy", "Web & App Vision"],
    bio: "A visionary leader driving CodeNeeti forward with innovation, experience, and a commitment to both digital products and developer growth.",
  },
  {
    name: "Sunny Kumar",
    role: "Co-Founder & MEO",
    photo: sunnyPhoto,
    skills: ["Leadership", "Communication", "Teamwork"],
    bio: "A strategic leader focused on business growth, effective management, and building meaningful relationships that drive long-term success.",
  },
];

const TEAM = [
  { name: "Kesher Tirkey",  role: "HR & Operations Manager", skills: ["Recruitment", "Team Management", "Operations"],     photo: kesherPhoto,   bio: "Leads hiring and team support while keeping day-to-day operations running smoothly across CodeNeeti." },
  { name: "Nikee Singh",    role: "Accountant",           skills: ["Accounting", "GST & Taxation", "Tally"],            photo: nikeePhoto,    bio: "Keeps CodeNeeti's finances accurate and organised, managing accounts, billing and compliance with care." },
  { name: "Dhanraj Kumar",  role: "Web & App Developer",    skills: ["React", "Flutter", "Node.js"],                        photo: dhanrajPhoto,  bio: "Builds fast, responsive websites and smooth mobile apps for Android and iOS, from idea to launch." },
  { name: "Nitish Yadav",   role: "Content Creator",      skills: ["Video Content", "Reels", "Storytelling"],           photo: nitishPhoto,   bio: "Creates engaging videos, reels and stories that bring the CodeNeeti brand to life across social media." },
  { name: "Rishu Vaihav",   role: "Video Editor",           skills: ["Premiere Pro", "After Effects", "Reels Editing"],     photo: rishuPhoto,    bio: "Turns raw footage into engaging videos, reels and ads with clean cuts, motion graphics and storytelling." },
  { name: "Vicky Kumar",    role: "Graphic Designer",       skills: ["Photoshop", "Illustrator", "Canva"],                  photo: vickyPhoto,    bio: "Designs eye-catching social media creatives, brand visuals and marketing graphics that stand out." },
];

export default function OurTeam() {
  return (
    <>
      <Helmet>
        <title>Our Team | CodeNeeti</title>
        <meta
          name="description"
          content="Meet the talented team behind CodeNeeti and our expertise in web development and technology training."
        />
        <link rel="canonical" href="https://codeneeti.com/team" />
      </Helmet>

      <PageHero
        crumb="Team"
        eyebrow="The people"
        title={<>Meet our <span className="grad-text">team</span></>}
        desc="Passionate professionals who bring skill, creativity and dedication to every project and every student."
      />

      <section className="section">
        <div className="container">
          <div className="founders-grid">
            {FOUNDERS.map((founder) => (
              <Reveal key={founder.name} className="card founder-card">
                <div className="founder-portrait">
                  <div className="founder-photo">
                    <img src={founder.photo} alt={founder.name} loading="lazy" />
                  </div>
                  <span className="chip chip-accent">{founder.role}</span>
                </div>
                <div className="founder-body">
                  <h2 className="h2">{founder.name}</h2>
                  <p className="lead">{founder.bio}</p>
                  <div className="chips">
                    {founder.skills.map((skill) => (
                      <span className="chip" key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <SectionHead
            center
            eyebrow="Core team"
            title={<>The minds behind <span className="grad-text">the work</span></>}
          />

          <div className="team-grid">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.08} className="card card-hover member-card">
                <div className="member-photo">
                  <img src={m.photo} alt={m.name} loading="lazy" />
                </div>
                <div className="member-body">
                  <span className="member-role">{m.role}</span>
                  <h3 className="h3">{m.name}</h3>
                  <p>{m.bio}</p>
                  <div className="chips">
                    {m.skills.map((s) => <span className="chip" key={s}>{s}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join us */}
      <section className="section-tight">
        <div className="container">
          <Reveal className="cta-band">
            <div className="eyebrow center">Careers</div>
            <h2 className="h2">Want to join our <span className="grad-text">team?</span></h2>
            <p className="lead">
              We're always looking for talented developers, designers and educators to join the CodeNeeti family.
            </p>
            <div className="actions">
              <a href="mailto:admin@codeneeti.com?subject=Job%20Application" className="btn btn-primary btn-lg">
                Apply Now <FiArrowRight />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
