const assignments = [
  {
    id: 1,
    title: 'NLP Homework 2: Sentiment Analysis Model',
    due: '4/20/2026',
    description:
      'Build a machine learning model to classify sentiment in movie reviews.',
    status: 'submitted',
    files: [
      { name: 'sentiment_model.py', size: '5.2 KB' },
      { name: 'report.pdf', size: '1.8 MB' },
    ],
  },
  {
    id: 2,
    title: 'NLP Homework 3: Named Entity Recognition',
    due: '4/25/2026',
    description:
      'Develop an NER system using spaCy or NLTK to extract entities from news articles.',
    status: 'pending',
    files: [],
  },
]

const past = [
  {
    id: 101,
    title: 'NLP Homework 1: Text Preprocessing Pipeline',
    submitted: '3/15/2026',
    fileCount: 2,
    grade: '95 / 100',
  },
]

const grades = [
  {
    id: 1,
    title: 'NLP Homework 1: Text Preprocessing Pipeline',
    submitted: '3/15/2026',
    grade: '95 / 100',
    status: 'graded',
  },
  {
    id: 2,
    title: 'NLP Homework 2: Sentiment Analysis Model',
    submitted: '4/18/2026',
    grade: '—',
    status: 'submitted',
  },
]

export { assignments, past, grades }
