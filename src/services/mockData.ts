import { Trend, Event } from '../types';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const mockTrends: Trend[] = [
  {
    id: 'trend_1',
    title: 'Artificial Intelligence Revolution',
    description: 'The rapid advancement of AI technology is transforming industries worldwide, from healthcare to finance, creating new opportunities and challenges for society.',
    country: 'Global',
    category: 'Technology',
    source: 'Tech Trends Analysis',
    trendingScore: 95,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    completedAt: undefined,
    tags: ['AI', 'Machine Learning', 'Automation', 'Future Tech', 'Innovation'],
    url: 'https://example.com/ai-revolution',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_2',
    title: 'Sustainable Living Movement',
    description: 'Growing awareness of climate change is driving a global shift toward eco-friendly lifestyles, renewable energy, and sustainable consumption patterns.',
    country: 'Global',
    category: 'Environment',
    source: 'Environmental Research',
    trendingScore: 88,
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
    completedAt: undefined,
    tags: ['Sustainability', 'Climate Change', 'Green Living', 'Renewable Energy', 'Eco-Friendly'],
    url: 'https://example.com/sustainable-living',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_3',
    title: 'Remote Work Evolution',
    description: 'The post-pandemic world has permanently changed how we work, with hybrid models and digital collaboration tools becoming the new standard.',
    country: 'Global',
    category: 'Business',
    source: 'Workplace Analytics',
    trendingScore: 92,
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
    completedAt: undefined,
    tags: ['Remote Work', 'Digital Transformation', 'Workplace', 'Productivity', 'Collaboration'],
    url: 'https://example.com/remote-work',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_4',
    title: 'Mental Health Awareness',
    description: 'Society is increasingly recognizing the importance of mental well-being, leading to better support systems and reduced stigma around mental health issues.',
    country: 'Global',
    category: 'Health',
    source: 'Health Research Institute',
    trendingScore: 87,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    completedAt: undefined,
    tags: ['Mental Health', 'Wellness', 'Psychology', 'Self-Care', 'Support'],
    url: 'https://example.com/mental-health',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_5',
    title: 'Cryptocurrency Adoption',
    description: 'Digital currencies are gaining mainstream acceptance, with major companies and institutions exploring blockchain technology and crypto payments.',
    country: 'Global',
    category: 'Finance',
    source: 'Financial Markets',
    trendingScore: 90,
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
    completedAt: undefined,
    tags: ['Cryptocurrency', 'Blockchain', 'Digital Finance', 'Bitcoin', 'Innovation'],
    url: 'https://example.com/crypto-adoption',
    imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_6',
    title: 'Space Tourism Boom',
    description: 'Private companies are making space travel accessible to civilians, revolutionizing the space industry and opening new frontiers for human exploration.',
    country: 'Global',
    category: 'Science',
    source: 'Space Industry Report',
    trendingScore: 85,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    completedAt: undefined,
    tags: ['Space Tourism', 'Space Exploration', 'Private Space', 'Innovation', 'Adventure'],
    url: 'https://example.com/space-tourism',
    imageUrl: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_7',
    title: 'Plant-Based Revolution',
    description: 'The shift toward plant-based diets is accelerating, driven by health consciousness, environmental concerns, and innovative food technology.',
    country: 'Global',
    category: 'Health',
    source: 'Food Industry Analysis',
    trendingScore: 83,
    createdAt: new Date('2024-01-09'),
    updatedAt: new Date('2024-01-09'),
    completedAt: undefined,
    tags: ['Plant-Based', 'Vegan', 'Health Food', 'Sustainability', 'Nutrition'],
    url: 'https://example.com/plant-based',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop'
  },
  {
    id: 'trend_8',
    title: 'Digital Nomad Lifestyle',
    description: 'More people are embracing location-independent work, combining travel with remote employment and creating new ways of living and working.',
    country: 'Global',
    category: 'Lifestyle',
    source: 'Lifestyle Research',
    trendingScore: 89,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    completedAt: undefined,
    tags: ['Digital Nomad', 'Remote Work', 'Travel', 'Lifestyle', 'Freedom'],
    url: 'https://example.com/digital-nomad',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
  }
];

export const mockEvents: Event[] = [
  {
    id: 'event_1',
    title: 'World Innovation Summit',
    description: 'A global gathering of thought leaders, entrepreneurs, and innovators to discuss breakthrough technologies and solutions for tomorrow\'s challenges.',
    country: 'Global',
    type: 'Conference',
    startDate: new Date('2024-03-15'),
    endDate: new Date('2024-03-17'),
    location: 'Virtual & Major Cities Worldwide',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Innovation', 'Technology', 'Global Summit', 'Networking', 'Future'],
    source: 'World Innovation Forum',
    url: 'https://example.com/innovation-summit',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop'
  },
  {
    id: 'event_2',
    title: 'Sustainable Fashion Week',
    description: 'Celebrating eco-conscious fashion with designers showcasing sustainable materials, ethical production, and circular fashion concepts.',
    country: 'Global',
    type: 'Cultural',
    startDate: new Date('2024-04-20'),
    endDate: new Date('2024-04-26'),
    location: 'Major Fashion Capitals',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Fashion', 'Sustainability', 'Eco-Friendly', 'Design', 'Ethical'],
    source: 'Global Fashion Council',
    url: 'https://example.com/sustainable-fashion',
    imageUrl: 'https://images.unsplash.com/photo-1445205170230-053b83028050?w=400&h=300&fit=crop'
  },
  {
    id: 'event_3',
    title: 'Digital Health Conference',
    description: 'Exploring the intersection of healthcare and technology, featuring telemedicine, AI diagnostics, and digital wellness solutions.',
    country: 'Global',
    type: 'Healthcare',
    startDate: new Date('2024-05-10'),
    endDate: new Date('2024-05-12'),
    location: 'Hybrid: Online & San Francisco',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Digital Health', 'Telemedicine', 'AI Healthcare', 'Wellness', 'Technology'],
    source: 'Digital Health Institute',
    url: 'https://example.com/digital-health',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop'
  },
  {
    id: 'event_4',
    title: 'Climate Action Festival',
    description: 'A celebration of environmental activism and sustainable solutions, featuring workshops, exhibits, and community engagement activities.',
    country: 'Global',
    type: 'Environmental',
    startDate: new Date('2024-06-05'),
    endDate: new Date('2024-06-05'),
    location: 'Worldwide Local Events',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Climate Action', 'Environment', 'Sustainability', 'Community', 'Activism'],
    source: 'Global Climate Initiative',
    url: 'https://example.com/climate-festival',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop'
  },
  {
    id: 'event_5',
    title: 'Future of Work Symposium',
    description: 'Examining how automation, AI, and changing workplace dynamics will reshape careers and employment in the coming decades.',
    country: 'Global',
    type: 'Business',
    startDate: new Date('2024-07-22'),
    endDate: new Date('2024-07-24'),
    location: 'Hybrid: Online & London',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Future of Work', 'Automation', 'AI', 'Career Development', 'Workplace'],
    source: 'Future Work Institute',
    url: 'https://example.com/future-work',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
  },
  {
    id: 'event_6',
    title: 'Global Music Festival',
    description: 'A worldwide celebration of music diversity, featuring artists from different cultures and genres, promoting unity through music.',
    country: 'Global',
    type: 'Cultural',
    startDate: new Date('2024-08-15'),
    endDate: new Date('2024-08-17'),
    location: 'Multiple Cities Worldwide',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Music', 'Global Culture', 'Festival', 'Unity', 'Diversity'],
    source: 'Global Music Foundation',
    url: 'https://example.com/global-music',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop'
  },
  {
    id: 'event_7',
    title: 'Tech for Good Summit',
    description: 'Showcasing how technology can solve global challenges, from poverty to education, featuring innovative solutions and social impact projects.',
    country: 'Global',
    type: 'Technology',
    startDate: new Date('2024-09-20'),
    endDate: new Date('2024-09-22'),
    location: 'Hybrid: Online & New York',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Tech for Good', 'Social Impact', 'Innovation', 'Global Challenges', 'Solutions'],
    source: 'Tech for Good Foundation',
    url: 'https://example.com/tech-for-good',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop'
  },
  {
    id: 'event_8',
    title: 'World Food Security Forum',
    description: 'Addressing global food challenges through sustainable agriculture, innovative farming methods, and equitable food distribution systems.',
    country: 'Global',
    type: 'Environmental',
    startDate: new Date('2024-10-10'),
    endDate: new Date('2024-10-12'),
    location: 'Rome, Italy & Virtual',
    isCompleted: false,
    completedAt: undefined,
    tags: ['Food Security', 'Sustainable Agriculture', 'Global Hunger', 'Innovation', 'Equity'],
    source: 'World Food Organization',
    url: 'https://example.com/food-security',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop'
  }
];

export const getMockTrends = (): Promise<Trend[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...mockTrends]);
    }, 1000);
  });
};

export const getMockEvents = (): Promise<Event[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...mockEvents]);
    }, 1000);
  });
};
