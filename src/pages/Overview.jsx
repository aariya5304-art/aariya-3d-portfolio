import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Clock,
  Code2,
  ExternalLink,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Target,
  User,
  Wrench,
} from 'lucide-react';
import { DashboardCard, StatCard } from '../components/DashboardCard';
import { ProjectCard } from '../components/ProjectCard';
import { certifications } from '../data/certifications';
import { education } from '../data/education';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';

export function Overview() {
  const totalTechnicalSkills = skillGroups.reduce((sum, group) => sum + group.items.length, 0);
  const primaryEducation = education[0];
  const technicalSkills = skillGroups[0]?.items ?? [];
  const internship = profile.internshipPreference;

  return (
    <div className="space-y-6">
      {/* Compact Workspace Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {profile.fullName ? `${profile.fullName} — Workspace Overview` : 'Workspace Overview'}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {profile.headline}
            {profile.location ? ` • ${profile.location}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {profile.socials.github && (
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <GitBranch className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              GitHub Profile
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          )}

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            Explore Projects
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 4-Column Key Metric Cards */}
      <section aria-label="Portfolio summary metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Academic CGPA"
            value={primaryEducation?.cgpa ?? '—'}
            helperText={
              primaryEducation
                ? `3rd Year • ${primaryEducation.expectedGraduation}`
                : 'No academic record'
            }
            icon={GraduationCap}
            to="/education"
            linkLabel="Details"
          />

          <StatCard
            label="Academic Projects"
            value={projects.length}
            helperText={projects[0]?.title ? 'FARMLINK' : 'No projects added'}
            icon={FolderKanban}
            to="/projects"
            linkLabel="View"
          />

          <StatCard
            label="Technical Skills"
            value={totalTechnicalSkills}
            helperText="5 core skills"
            icon={Wrench}
            to="/skills"
            linkLabel="Stack"
          />

          <StatCard
            label="Certifications"
            value={certifications.length}
            helperText={
              certifications.length > 0
                ? `${certifications.length} verified`
                : 'None added yet'
            }
            icon={Award}
            to="/certifications"
            linkLabel="Manage"
          />
        </div>
      </section>

      {/* Main 12-Column SaaS Grid */}
      <section aria-label="Dashboard details" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Primary Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Career Objective & Internship Availability */}
          <DashboardCard
            title="Career Objective & Internship Target"
            subtitle="Seeking a 1-month software or web development internship"
            icon={Target}
            action={
              <Link
                to="/resume"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          >
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.careerObjective}
            </p>

            {internship && (
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 xl:grid-cols-4 dark:border-slate-800/80">
                <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <Briefcase className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    Target Role
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Web / Software Dev Intern
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <Clock className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    Duration
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {internship.duration}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    Location
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {internship.preferredLocation}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                    Preferred Joining
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {internship.preferredJoining}
                  </p>
                </div>
              </div>
            )}
          </DashboardCard>

          {/* Featured Project Section */}
          <DashboardCard
            title="Featured Academic Project"
            subtitle="Active build & planned architecture"
            icon={FolderKanban}
            action={
              <Link
                to="/projects"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                All Projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          >
            {projects.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No projects listed yet.
              </p>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <ProjectCard key={project.id} {...project} showFullDescription />
                ))}
              </div>
            )}
          </DashboardCard>

          {/* Technical Skills Matrix */}
          <DashboardCard
            title="Technical Skills"
            subtitle="Core foundations across web, programming, databases, and version control"
            icon={Code2}
            action={
              <Link
                to="/skills"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Full Matrix
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
            contentClassName="p-0"
          >
            {technicalSkills.length === 0 ? (
              <div className="p-6 text-sm text-slate-500 dark:text-slate-400">
                No technical skills configured yet.
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {technicalSkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-col justify-between gap-1 px-6 py-3.5 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {skill.name}
                      </span>
                    </div>
                    <span className="pl-4.5 text-xs text-slate-500 dark:text-slate-400 sm:pl-0 sm:text-right">
                      {skill.detail}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </DashboardCard>
        </div>

        {/* Right Secondary Column */}
        <div className="space-y-6 lg:col-span-4">
          {/* Profile & Contact Card */}
          <DashboardCard
            title="Profile Summary"
            subtitle="Details & contact"
            icon={User}
            action={
              <Link
                to="/about"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                About
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          >
            <div className="flex items-center gap-3.5">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.fullName}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                />
              ) : (
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  {profile.initials || 'AM'}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                  {profile.fullName}
                </p>
                <p className="text-xs leading-snug text-slate-500 dark:text-slate-400">
                  {profile.headline}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-xs dark:border-slate-800/80">
              {profile.location && (
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <dt className="sr-only">Location</dt>
                  <dd>{profile.location}</dd>
                </div>
              )}

              {profile.email && (
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <dt className="sr-only">Email</dt>
                  <dd className="truncate">
                    <a
                      href={`mailto:${profile.email}`}
                      className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              )}

              {profile.phone && (
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <dt className="sr-only">Phone</dt>
                  <dd className="tabular-nums">
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
              )}

              {profile.socials.github && (
                <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                  <GitBranch className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <dt className="sr-only">GitHub</dt>
                  <dd className="truncate">
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      github.com/aariya5304-art
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </DashboardCard>

          {/* Education Snapshot */}
          <DashboardCard
            title="Education"
            subtitle="Current academic track"
            icon={GraduationCap}
            action={
              <Link
                to="/education"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                View
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          >
            {primaryEducation ? (
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {primaryEducation.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {primaryEducation.institution}, {primaryEducation.location}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40">
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Current Year</p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                      3rd Year
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Graduation</p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {primaryEducation.expectedGraduation}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">No education data added.</p>
            )}
          </DashboardCard>

          {/* Career Interests & Soft Skills */}
          <DashboardCard
            title="Focus & Strengths"
            subtitle="Career interests and soft skills"
            icon={Briefcase}
          >
            <div className="space-y-4">
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  <Sparkles className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                  Career Interests
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.careerInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-blue-200/80 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 dark:border-slate-800/80">
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Soft Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>
      </section>
    </div>
  );
}
