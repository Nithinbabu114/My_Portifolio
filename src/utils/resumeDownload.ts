import { portfolioData } from '../data/portfolioData';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildPrintableResumeHtml(): string {
  const { personal, socials, about, chakraSkills, experience, projects, education, certifications, achievements } =
    portfolioData;

  const experienceHtml = experience.roles
    .map(
      (role) => `
      <div class="item">
        <div class="item-head">
          <strong>${escapeHtml(role.roleTitle)} — ${escapeHtml(role.company)}, ${escapeHtml(role.location)}</strong>
          <span>${escapeHtml(role.period)}</span>
        </div>
        <ul>
          ${role.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  const projectsHtml = projects
    .map(
      (project) => `
      <div class="item">
        <div class="item-head">
          <strong>${escapeHtml(project.title)} (${escapeHtml(project.status)})</strong>
          <span>${escapeHtml(project.technologies.join(' · '))}</span>
        </div>
        <p>${escapeHtml(project.shortDescription)}</p>
        <ul>
          ${project.capabilities.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  const skillsHtml = chakraSkills
    .map(
      (group) =>
        `<p><strong>${escapeHtml(group.domain)}:</strong> ${escapeHtml(group.skills.join(', '))}</p>`
    )
    .join('');

  const educationHtml = education
    .map(
      (edu) => `
      <div class="item-head">
        <span><strong>${escapeHtml(edu.degree)}</strong> — ${escapeHtml(edu.institution)}, ${escapeHtml(edu.location)}</span>
        <span>${escapeHtml(edu.year)} · ${escapeHtml(edu.gradeLabel)}: ${escapeHtml(edu.gradeValue)}</span>
      </div>
    `
    )
    .join('');

  const certHtml = certifications
    .map(
      (cert) =>
        `<li>${escapeHtml(cert.title)} — ${escapeHtml(cert.issuer)}${cert.year ? ` (${escapeHtml(cert.year)})` : ''}</li>`
    )
    .join('');

  const achievementHtml = achievements
    .map(
      (ach) =>
        `<li><strong>${escapeHtml(ach.title)}</strong> — ${escapeHtml(ach.event)}, ${escapeHtml(ach.institution)}</li>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(personal.name)} — Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #18181b; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.55; }
    header { border-bottom: 2px solid #18181b; padding-bottom: 14px; margin-bottom: 22px; }
    h1 { margin: 0; font-size: 28px; letter-spacing: 0.02em; }
    .subtitle { margin: 6px 0 8px; font-weight: 600; color: #3f3f46; font-size: 14px; }
    .meta { font-size: 13px; color: #52525b; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #d4d4d8; padding-bottom: 4px; margin-top: 22px; margin-bottom: 10px; color: #18181b; }
    .item { margin-bottom: 14px; }
    .item-head { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 14px; margin-bottom: 4px; }
    p { margin: 4px 0 8px; font-size: 14px; }
    ul { margin: 4px 0 0 18px; padding: 0; font-size: 14px; }
    li { margin-bottom: 3px; }
    @media print { body { margin: 16px auto; } }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(personal.name)}</h1>
    <div class="subtitle">${escapeHtml(personal.identityRoles.join(' | '))}</div>
    <div class="meta">${escapeHtml(personal.location)} · ${escapeHtml(socials.email)}</div>
  </header>

  <section>
    <h2>Profile</h2>
    <p>${escapeHtml(personal.introduction)}</p>
    <p>${escapeHtml(about.paragraphs[2])}</p>
  </section>

  <section>
    <h2>Experience</h2>
    ${experienceHtml}
  </section>

  <section>
    <h2>Projects</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>Skills</h2>
    ${skillsHtml}
  </section>

  <section>
    <h2>Education</h2>
    ${educationHtml}
  </section>

  <section>
    <h2>Certifications</h2>
    <ul>${certHtml}</ul>
  </section>

  <section>
    <h2>Achievements</h2>
    <ul>${achievementHtml}</ul>
  </section>
</body>
</html>`;
}

export function triggerResumeDownload(): { mode: 'configured' | 'generated'; fileName: string } {
  const { resumeUrl, resumeFileName } = portfolioData.personal;

  const trimmedUrl = (resumeUrl ?? '').trim();

  if (trimmedUrl.length > 0) {
    const link = document.createElement('a');
    link.href = trimmedUrl;
    link.download = resumeFileName || 'Nithin_Babu_Resume.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return { mode: 'configured', fileName: link.download };
  }

  const html = buildPrintableResumeHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = resumeFileName || 'Nithin_Babu_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

  return { mode: 'generated', fileName: link.download };
}
