import { useMemo, useState } from 'react';
import { ArrowUpRight, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { education } from '../data/education';

function AboutExperience({ profile, projects }) {
  const [activeMilestone, setActiveMilestone] = useState('education');
  const currentEducation = education[0];

  const milestones = useMemo(() => {
    const internship = profile.internshipPreference;
    return [
      {
        id: 'education',
        index: '01',
        label: 'EDUCATION',
        title: 'Computer Science & Engineering',
        meta: `${currentEducation.institution} · ${currentEducation.expectedGraduation}`,
        detail: `${currentEducation.status}. Current CGPA: ${currentEducation.cgpa}.`,
      },
      {
        id: 'learning',
        index: '02',
        label: 'EXPLORING',
        title: 'Web & software development',
        meta: 'Frontend · Backend · Databases',
        detail: `Current interests: ${profile.careerInterests.join(', ')}.`,
      },
      {
        id: 'projects',
        index: '03',
        label: 'BUILDING',
        title: 'Learning through projects',
        meta: `${projects.length} projects shown in this portfolio`,
        detail: projects.map((project) => project.name).join(' · '),
      },
      {
        id: 'direction',
        index: '04',
        label: 'NEXT DIRECTION',
        title: 'A software development internship',
        meta: `${internship.duration} · ${internship.preferredLocation} · ${internship.preferredJoining}`,
        detail: `Interested role: ${internship.role}.`,
      },
    ];
  }, [currentEducation, profile, projects]);

  const selectedMilestone = milestones.find((milestone) => milestone.id === activeMilestone) ?? milestones[0];

  return (
    <section className="about-section section-pad" id="about">
      <div className="section-kicker reveal"><span>01 — A LITTLE INTRO</span><span>GET TO KNOW ME</span></div>
      <div className="about-experience-grid">
        <div className="about-identity-column reveal">
          <article className="about-profile-card" data-about-card>
            <div className="profile-card-topline"><span>DEVELOPER IDENTITY</span><span>AM / 01</span></div>
            <div className="profile-photo-stage">
              <div className="profile-halo profile-halo-one" />
              <div className="profile-halo profile-halo-two" />
              <img src={profile.photo} alt="Portrait of Aariya M" />
              <span className="profile-photo-label">CSE · CLASS OF {currentEducation.expectedGraduation}</span>
              <span className="profile-scanline" />
            </div>
            <div className="profile-interest-reveal"><span>CAREER INTERESTS</span><p>{profile.careerInterests.join(' · ')}</p></div>
            <div className="profile-card-identity">
              <div>
                <p className="profile-card-eyebrow">COMPUTER SCIENCE & ENGINEERING</p>
                <h3 className="magnetic-text">AARIYA M<span>.</span></h3>
              </div>
              <span className="profile-status"><i /> LEARNING / BUILDING</span>
            </div>
            <div className="profile-card-footer">
              <span><MapPin size={13} /> {profile.location}</span>
              <span>FULL-STACK INTEREST</span>
            </div>
          </article>

          <div className="about-stat-grid" aria-label="Portfolio facts">
            <article className="about-stat"><span>ACADEMIC SCORE</span><strong>{currentEducation.cgpa}</strong><small>CGPA</small></article>
            <article className="about-stat"><span>GRADUATION</span><strong>{currentEducation.expectedGraduation}</strong><small>EXPECTED</small></article>
            <article className="about-stat"><span>SELECTED WORK</span><strong>{String(projects.length).padStart(2, '0')}</strong><small>PROJECTS</small></article>
          </div>
        </div>

        <div className="about-copy reveal">
          <p className="eyebrow dark-eyebrow">WHO'S BEHIND THE CODE?</p>
          <h2 className="about-display-title">ABOUT<br /><em>ME</em><span className="heading-dot">.</span></h2>
          <p className="about-lead">Curious by nature.<br /><span>Developer in progress.</span></p>
          <p>Hi, I'm Aariya M, a Computer Science and Engineering student at Anna University. I'm interested in web development and modern software technologies, and I enjoy creating responsive websites and practical applications.</p>
          <p>Through academic and personal projects, I'm exploring frontend and backend development, databases, and full-stack workflows. My goal is to keep improving, collaborate with others, and build useful digital solutions that solve real-world problems.</p>
          <div className="about-meta">
            <div><small>EDUCATION</small><strong><GraduationCap size={16} /> CSE · CLASS OF {currentEducation.expectedGraduation}</strong></div>
            <div><small>ACADEMIC SCORE</small><strong>{currentEducation.cgpa} <small>CGPA</small></strong></div>
            <div><small>LOCATION</small><strong><MapPin size={15} /> TAMIL NADU, INDIA</strong></div>
          </div>
          <a className="underlined-link" href={profile.socials.github} target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={16} /></a>
        </div>
      </div>

      <div className="journey-panel reveal">
        <div className="journey-heading">
          <div><p className="eyebrow dark-eyebrow">A CONTINUOUS PATH</p><h3>MY <em>JOURNEY</em></h3></div>
          <span><Sparkles size={14} /> LEARNING IN PUBLIC</span>
        </div>
        <div className="journey-layout">
          <div className="journey-list" role="tablist" aria-label="Developer journey milestones">
            {milestones.map((milestone) => (
              <button
                className={`journey-milestone${milestone.id === activeMilestone ? ' is-active' : ''}`}
                type="button"
                role="tab"
                id={`journey-tab-${milestone.id}`}
                aria-controls="journey-detail"
                aria-selected={milestone.id === activeMilestone}
                key={milestone.id}
                onClick={() => setActiveMilestone(milestone.id)}
              >
                <span className="journey-marker">{milestone.index}</span>
                <span className="journey-milestone-copy"><small>{milestone.label}</small><strong>{milestone.title}</strong><em>{milestone.meta}</em></span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
          <div className="journey-detail" id="journey-detail" role="tabpanel" aria-labelledby={`journey-tab-${selectedMilestone.id}`} aria-live="polite">
            <span className="journey-detail-index">{selectedMilestone.index} / 04</span>
            <p>{selectedMilestone.label}</p>
            <h4>{selectedMilestone.title}</h4>
            <span className="journey-detail-rule" />
            <p className="journey-detail-copy">{selectedMilestone.detail}</p>
            {selectedMilestone.id === 'projects' && (
              <div className="journey-project-links">
                {projects.map((project) => project.url && <a key={project.id} href={project.url} target="_blank" rel="noreferrer">{project.name}<ArrowUpRight size={12} /></a>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutExperience;