import type { ApplicationStatus, MessageStatus, ProjectType, PublicationStatus } from '../types/cms';

export function getAccentClasses(style: string): string {
  switch (style) {
    case 'blue':
      return 'bg-electric-blue/15 text-electric-blue dark:text-sky-300 border border-electric-blue/30';
    case 'cyan':
      return 'bg-cyan-accent/15 text-info dark:text-cyan-accent border border-cyan-accent/30';
    case 'green':
      return 'bg-success/15 text-success dark:text-emerald-300 border border-success/30';
    case 'amber':
      return 'bg-warning/15 text-warning dark:text-amber-300 border border-warning/30';
    case 'red':
      return 'bg-error/15 text-error dark:text-rose-300 border border-error/30';
    default:
      return 'bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant';
  }
}

export function getApplicationStatusClasses(status: ApplicationStatus): string {
  switch (status) {
    case 'Production':
    case 'Completed':
      return 'bg-success/15 text-success dark:text-emerald-300 border-success/30';
    case 'Testing':
      return 'bg-warning/15 text-warning dark:text-amber-300 border-warning/30';
    case 'Development':
      return 'bg-electric-blue/15 text-electric-blue dark:text-sky-300 border-electric-blue/30';
    case 'Prototype':
    case 'Planning':
      return 'bg-cyan-accent/15 text-info dark:text-cyan-accent border-cyan-accent/30';
    case 'Idea':
      return 'bg-dark-surface-container-high text-dark-on-surface-variant border-dark-outline-variant';
    case 'Archived':
      return 'bg-dark-surface-container text-dark-outline border-dark-outline-variant';
    default:
      return 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant';
  }
}

export function getProjectTypeClasses(projectType: ProjectType): string {
  switch (projectType) {
    case 'Personal':
      return 'bg-cyan-accent/15 text-info dark:text-cyan-accent border-cyan-accent/30';
    case 'Collaborative':
      return 'bg-electric-blue/15 text-electric-blue dark:text-sky-300 border-electric-blue/30';
    case 'Professional Contribution':
      return 'bg-success/15 text-success dark:text-emerald-300 border-success/30';
    case 'Confidential':
      return 'bg-warning/15 text-warning dark:text-amber-300 border-warning/30';
    default:
      return 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant';
  }
}

export function getPubStatusClasses(status: PublicationStatus): string {
  switch (status) {
    case 'published':
      return 'bg-success/15 text-success dark:text-emerald-300 border-success/30';
    case 'draft':
      return 'bg-warning/15 text-warning dark:text-amber-300 border-warning/30';
    case 'archived':
      return 'bg-dark-surface-container text-dark-outline border-dark-outline-variant';
  }
}

export function getMessageStatusClasses(status: MessageStatus): string {
  switch (status) {
    case 'new':
      return 'bg-cyan-accent/15 text-info dark:text-cyan-accent border-cyan-accent/30';
    case 'in_review':
      return 'bg-warning/15 text-warning dark:text-amber-300 border-warning/30';
    case 'replied':
      return 'bg-success/15 text-success dark:text-emerald-300 border-success/30';
    case 'archived':
      return 'bg-dark-surface-container text-dark-outline border-dark-outline-variant';
  }
}
