// All text on the site lives here. Edit this file to change the portfolio.

export const me = {
  name: 'Rahul Patil',
  role: 'Design · Develop · Build',
  intro:
    'I turn ideas into design and build products for the web, caring about both how they work and how they feel to use.',
  status: 'Open to full-time roles',
  email: 'rahulrpatil1502@gmail.com',
  github: 'https://github.com/RahulPatil-15',
  linkedin: 'https://linkedin.com/in/rahulrpatil15',
  x: 'https://x.com/rahulthq',
  resume: '/Rahul_Patil_Resume.pdf',
}

export const projects = [
  
  {
    name: 'TalkSpace',
    summary: 'Private one-to-one chat with text and photos that arrive instantly.',
    detail: 'Online status, typing indicator, sent and seen ticks, unread counts.',
    stack: ['React', 'Node.js', 'Express', 'Socket.io', 'MongoDB', 'JWT'],
    live: 'https://talkspace-beta.vercel.app/',
    code: 'https://github.com/RahulPatil-15/talkspace',
    image: '/shots/talkspace.jpg',
  },
  {
    name: 'MetaClear',
    summary: 'Shows the hidden data inside a photo and gives you a clean copy.',
    detail: 'Runs entirely in the browser, so the photo is never uploaded.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Canvas', 'exifr'],
    live: 'https://metaclear-three.vercel.app/',
    code: 'https://github.com/RahulPatil-15/metaclear',
    image: '/shots/metaclear.jpg',
  },

  {
    name: 'Image Denoising',
    summary: 'A convolutional autoencoder that removes noise from face images.',
    detail: 'Published at IEEE I2CT 2023, with 35 dB PSNR.',
    stack: ['Python', 'PyTorch'],
    live: '',
    paper: 'https://doi.org/10.1109/I2CT57861.2023.10126382',
    code: 'https://github.com/RahulPatil-15/Image-Denoising-using-Autoencoders',
    image: '',
  },
]

export const experience = {
  company: 'Pravinya Infotech',
  role: 'Full Stack Developer Intern',
  period: 'Jan 2024 – May 2024',
  points: [
    'Built Learning Management System modules with React, Node.js, Express and MongoDB.',
    'Built REST APIs with JWT authentication and role-based access.',
    'Tested the application, documented it and wrote knowledge articles.',
    'Helped clients during the initial handover.',
  ],
}

export const education = [
  { title: 'Bachelor of Engineering in Computer Science and Engineering', place: 'KLE Technological University, Hubballi', period: '2021 – 2025' },
]

export const skills = [
  { group: 'Languages', items: 'JavaScript, TypeScript, Java, Python' },
  { group: 'Frontend', items: 'React, HTML, CSS, Tailwind CSS' },
  { group: 'Backend', items: 'Node.js, Express, REST APIs' },
  { group: 'Databases', items: 'MongoDB, MySQL' },
  { group: 'Tools', items: 'Git, GitHub, Postman, Vercel' },
]
