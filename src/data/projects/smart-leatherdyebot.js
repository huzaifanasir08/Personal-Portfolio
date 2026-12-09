// Case study: Smart LeatherDyeBot (final year project: AI colour matching for leather dyeing).
// English only: the site falls back to `en` when another language is asked for.
const project = {
  id: 'smart-leatherdyebot',
  year: '2025',
  categoryKey: 'ai',
  accent: '#b8692f',
  stack: [
    'TensorFlow / Keras',
    'NumPy · Pillow',
    'Django 5',
    'Django REST Framework',
    'PostgreSQL',
    'JWT Auth',
    'React 19 + Vite',
    'Docker · Gunicorn',
  ],
  en: {
    title: 'Smart LeatherDyeBot',
    tagline: 'AI colour matching for leather dyeing',
    client: 'Final year project · leather tanneries',
    platform: 'Web App + ML API + Dye Dispenser',
    summary:
      'An AI-based colour matching system for leather dyeing: a photo of a leather sample goes in, a trained model predicts the dye colour, and validated results feed back into later predictions.',
    overview:
      'Smart LeatherDyeBot replaces guesswork in the dye house with a model. An operator photographs a leather sample and uploads it; a Keras CNN trained on leather swatches predicts the RGB values of the dye to mix, and the result is logged and sent on to the dispenser. When the dyed piece comes back, the operator uploads it again as a validation sample, and the system records how far the real colour drifted from the prediction. The next time the model predicts the same base colour, that difference is applied automatically, so the system keeps correcting itself on the tannery\'s own leather, dyes and lighting.',
    challenge:
      'Tanneries match leather colours by eye and by trial batches. Each miss means another round of mixing, dyeing and drying, which wastes dye, hides and labour, and results change from one operator to the next. Leather texture, grain and lighting also make a plain colour picker unreliable.',
    solution:
      'A Django REST API wraps a TensorFlow model that reads a 128×128 photo of the sample and predicts the dye RGB. Every prediction is stored in PostgreSQL. Validation samples store the difference between predicted and actual colour, and that correction is reused for matching predictions. A small React app, protected by JWT login, handles sample upload and shows the prediction log, while a dispense endpoint lets the hardware confirm each colour it has mixed.',
    impact: [
      { label: 'Model input', value: '128×128', desc: 'Each photo is resized and normalised before the CNN predicts the dye RGB.' },
      { label: 'Sample types', value: '2', desc: 'Input samples get a prediction; validation samples correct it.' },
      { label: 'Dispenser check', value: '3 s', desc: 'The app polls the dispenser and confirms every colour it mixes.' },
    ],
    features: [
      { title: 'Photo to dye colour', desc: 'Upload a photo of a leather sample and the model returns the RGB values of the dye to mix.' },
      { title: 'Self-correcting predictions', desc: 'Validated results store the colour difference, which is applied the next time the same colour is predicted.' },
      { title: 'Validation workflow', desc: 'Re-upload a dyed piece against its log ID to measure the drift and mark that prediction as validated.' },
      { title: 'Prediction log', desc: 'Every prediction with its RGB values, a colour swatch, the correction, validation status and time.' },
      { title: 'Dispenser hand-off', desc: 'The dispenser reads the latest colour from the API and marks it as dispensed; the app shows a confirmation.' },
      { title: 'Secure access', desc: 'JWT login protects the upload and log screens; passwords are changed through the Django admin.' },
      { title: 'Image preview', desc: 'The chosen photo is previewed before submitting, so operators can check framing and lighting.' },
      { title: 'Containerised API', desc: 'The Django and TensorFlow API ships with Docker and Docker Compose, served by Gunicorn and WhiteNoise.' },
    ],
    tags: ['AI', 'Computer Vision', 'TensorFlow', 'Django', 'Manufacturing'],
  },
  pages: [
    {
      path: '',
      en: { name: 'Sample upload', desc: 'Upload a leather photo as an input or validation sample. Try one of the demo swatches: the preview reads its colour and logs the prediction.' },
    },
    {
      path: 'prediction-logs',
      en: { name: 'Prediction logs', desc: 'Every prediction with RGB values, a swatch, the stored correction, validation status and timestamp.' },
    },
    {
      path: 'login',
      en: { name: 'Login', desc: 'JWT sign-in that protects the upload and log screens. In the demo, any username and password works.' },
    },
  ],
};

export default project;
