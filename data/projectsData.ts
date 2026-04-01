interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'RedScrap',
    description:
      'A research data collection tool designed to support structured extraction of social and digital community data for policy and practice research.',
  },
  {
    title: 'RedScribe',
    description:
      'A research writing and synthesis workflow assistant that helps organize notes, coding outputs, and draft-ready narrative summaries.',
  },
  {
    title: 'Mixed-Methods Workflow Templates',
    description:
      'Reusable templates for integrating qualitative netnography insights with quantitative findings to improve transparency and consistency in reporting.',
  },
]

export default projectsData
