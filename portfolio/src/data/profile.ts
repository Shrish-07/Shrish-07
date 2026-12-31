/* == Profile, the identity layer of the site. == */

export const profile = {
  name: 'Shrish Mudumby Venugopal',
  shortName: 'Shrish Mudumby Venugopal',
  educationLine: 'Computer Science and Mathematics, Rutgers University',
  intro:
    'I study Computer Science and Mathematics at Rutgers University. I work on statistical models, multi-agent systems and open-source Python software.',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Shrish-07',
      note: 'Code and contributions',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shrish-mudumby-venugopal-57884a358/',
      note: 'Messages and professional inquiries',
    },
    {
      id: 'medium',
      label: 'Medium',
      url: 'https://medium.com/@shrishvenugopal11',
      note: 'Essays',
    },
    {
      id: 'ssrn',
      label: 'SSRN reference',
      url: 'https://doi.org/10.2139/ssrn.6078546',
      note: 'Equity signal study',
    },
  ],
  contactForm: {
    /* Web3Forms access key. Messages reach my inbox without exposing an address. */
    accessKey: 'abed3013-4135-4b21-9100-3f8c60dae2b6',
  },
} as const
