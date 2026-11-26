// Newest first. `date` is shown in the left column (a year, or e.g. "Feb 10, 2026").
// To link parts of a sentence, add `links: [{ text, href }]`. Each matching phrase in `text` becomes a link.
const NEWS = [
  {
    date: '2026',
    text: 'Invited talk on AI and NLP for low-resource languages at the MTN Tekyerema Pa Hackathon.',
    links: [{ text: 'AI and NLP for low-resource languages', href: 'https://youtu.be/CIv0n-LxW-U' }],
  },
  {
    date: '2026',
    text: 'Invited talk at the Africa AI Upskilling Conference.',
  },
  {
    date: '2025',
    text: 'Invited talk at Google Ghana on speech synthesis for Ghanaian languages.',
  },
  {
    date: '2025',
    text: 'Presented at the GDI UCL Tekyerema Pa Hackathon.',
  },
  {
    date: '2025',
    text: 'Presented at the School of Languages Conference (SOLCON V), University of Ghana.',
    links: [{ text: 'School of Languages Conference (SOLCON V)', href: 'https://linguistlist.org/issues/36/2176/' }],
  },
  {
    date: '2024',
    text: 'New preprint! With Dr. Rose-Mary.',
    links: [
      {
        text: 'New preprint',
        href: 'https://www.researchgate.net/publication/408918975_Exploring_the_Efficacy_of_Machine_Learning_and_Deep_Learning_in_Diabetes_Prediction_A_Comparative_Analysis_and_AI_Explainability',
      },
    ],
  },
  {
    date: '2024',
    text: 'Poster presentation on explainable ML on Ghanaian clinical data at Deep Learning IndabaX Ghana.',
    links: [
      {
        text: 'explainable ML on Ghanaian clinical data',
        href: 'https://www.researchgate.net/publication/408918975_Exploring_the_Efficacy_of_Machine_Learning_and_Deep_Learning_in_Diabetes_Prediction_A_Comparative_Analysis_and_AI_Explainability',
      },
      { text: 'Deep Learning IndabaX Ghana', href: 'https://deeplearningindaba.com/2024/indabax/ghana/' },
    ],
  },
]

function renderText({ text, links = [] }) {
  // Split the sentence around each linked phrase, in the order the phrases appear.
  const found = links
    .map((link) => ({ ...link, index: text.indexOf(link.text) }))
    .filter((link) => link.index !== -1)
    .sort((a, b) => a.index - b.index)

  const parts = []
  let cursor = 0
  for (const link of found) {
    if (link.index < cursor) continue
    parts.push(text.slice(cursor, link.index))
    parts.push(
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noreferrer"
        className="text-[#b509ac] hover:underline underline-offset-4"
      >
        {link.text}
      </a>,
    )
    cursor = link.index + link.text.length
  }
  parts.push(text.slice(cursor))
  return parts
}

export default function News() {
  return (
    <section id="news" className="pt-8 sm:pt-10 pb-16 sm:pb-20 border-b border-black/10">
      <div className="mb-10">
        <h2 className="font-serif text-3xl sm:text-4xl font-normal">News</h2>
      </div>

      <ul className="max-w-4xl space-y-6 sm:space-y-5">
        {NEWS.map((item) => (
          <li key={item.text} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-8">
            <span className="text-sm font-semibold sm:pt-0.5">{item.date}</span>
            <p className="text-base leading-relaxed text-black/80">{renderText(item)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
