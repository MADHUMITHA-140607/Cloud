const services = [
  {
    id: 1,
    name: "AWS Lambda",
    provider: "AWS",
    description: "Run backend code without managing servers.",
    tags: ["Backend", "Serverless"],
    budget: "medium",
    level: "intermediate",
    pricingUrl: "https://aws.amazon.com/lambda/pricing/",
    docsUrl: "https://docs.aws.amazon.com/lambda/"
  },
  {
    id: 2,
    name: "Firebase",
    provider: "Google",
    description: "Backend-as-a-service for apps.",
    tags: ["Backend", "Database", "Authentication", "Mobile"],
    budget: "free",
    level: "beginner",
    pricingUrl: "https://firebase.google.com/pricing",
    docsUrl: "https://firebase.google.com/docs"
  },
  {
    id: 3,
    name: "Vercel",
    provider: "Vercel",
    description: "Frontend hosting and serverless functions.",
    tags: ["Frontend", "Hosting"],
    budget: "free",
    level: "beginner",
    pricingUrl: "https://vercel.com/pricing",
    docsUrl: "https://vercel.com/docs"
  },
  {
    id: 4,
    name: "MongoDB Atlas",
    provider: "MongoDB",
    description: "Cloud NoSQL database service.",
    tags: ["Database"],
    budget: "free",
    level: "beginner",
    pricingUrl: "https://www.mongodb.com/pricing",
    docsUrl: "https://www.mongodb.com/docs/"
  },
  {
    id: 5,
    name: "Google Cloud Run",
    provider: "Google Cloud",
    description: "Run containers in a fully managed environment.",
    tags: ["Backend", "Serverless"],
    budget: "medium",
    level: "intermediate",
    pricingUrl: "https://cloud.google.com/run/pricing",
    docsUrl: "https://cloud.google.com/run/docs"
  },
  {
    id: 6,
    name: "Azure Blob Storage",
    provider: "Microsoft Azure",
    description: "Scalable object storage for unstructured data.",
    tags: ["Storage"],
    budget: "low",
    level: "beginner",
    pricingUrl: "https://azure.microsoft.com/pricing/details/storage/blobs/",
    docsUrl: "https://learn.microsoft.com/en-us/azure/storage/blobs/"
  },
  {
    id: 7,
    name: "AWS EC2",
    provider: "AWS",
    description: "Virtual servers in the cloud.",
    tags: ["Compute", "Backend"],
    budget: "high",
    level: "advanced",
    pricingUrl: "https://aws.amazon.com/ec2/pricing/",
    docsUrl: "https://docs.aws.amazon.com/ec2/"
  },
  {
    id: 8,
    name: "Supabase",
    provider: "Supabase",
    description: "Open-source Firebase alternative.",
    tags: ["Database", "Backend", "Authentication"],
    budget: "free",
    level: "beginner",
    pricingUrl: "https://supabase.com/pricing",
    docsUrl: "https://supabase.com/docs"
  },
  {
    id: 9,
    name: "Netlify",
    provider: "Netlify",
    description: "Deploy modern web apps with ease.",
    tags: ["Frontend", "Hosting"],
    budget: "free",
    level: "beginner",
    pricingUrl: "https://www.netlify.com/pricing/",
    docsUrl: "https://docs.netlify.com/"
  },
  {
    id: 10,
    name: "AWS S3",
    provider: "AWS",
    description: "Highly scalable cloud storage.",
    tags: ["Storage"],
    budget: "low",
    level: "beginner",
    pricingUrl: "https://aws.amazon.com/s3/pricing/",
    docsUrl: "https://docs.aws.amazon.com/s3/"
  },
  {
    id: 11,
    name: "Google BigQuery",
    provider: "Google Cloud",
    description: "Data warehouse for analytics.",
    tags: ["Database", "Analytics"],
    budget: "high",
    level: "advanced",
    pricingUrl: "https://cloud.google.com/bigquery/pricing",
    docsUrl: "https://cloud.google.com/bigquery/docs"
  },
  {
    id: 12,
    name: "OpenAI API",
    provider: "OpenAI",
    description: "AI models for text and automation.",
    tags: ["AI"],
    budget: "medium",
    level: "intermediate",
    pricingUrl: "https://openai.com/pricing",
    docsUrl: "https://platform.openai.com/docs"
  },
  {
    id: 13,
    name: "AWS Rekognition",
    provider: "AWS",
    description: "Image and video analysis using AI.",
    tags: ["AI"],
    budget: "high",
    level: "advanced",
    pricingUrl: "https://aws.amazon.com/rekognition/pricing/",
    docsUrl: "https://docs.aws.amazon.com/rekognition/"
  },
  {
    id: 14,
    name: "Cloudflare Pages",
    provider: "Cloudflare",
    description: "Fast frontend hosting with CDN.",
    tags: ["Frontend", "Hosting", "CDN"],
    budget: "free",
    level: "beginner",
    pricingUrl: "https://developers.cloudflare.com/pages/",
    docsUrl: "https://developers.cloudflare.com/pages/"
  },
  {
    id: 15,
    name: "DigitalOcean Droplets",
    provider: "DigitalOcean",
    description: "Simple cloud virtual machines.",
    tags: ["Compute", "Backend"],
    budget: "medium",
    level: "intermediate",
    pricingUrl: "https://www.digitalocean.com/pricing",
    docsUrl: "https://docs.digitalocean.com/"
  },
  {
    id: 16,
    name: "PlanetScale",
    provider: "PlanetScale",
    description: "Serverless MySQL platform.",
    tags: ["Database"],
    budget: "medium",
    level: "intermediate",
    pricingUrl: "https://planetscale.com/pricing",
    docsUrl: "https://planetscale.com/docs"
  },
  {
    id: 17,
    name: "Auth0",
    provider: "Auth0",
    description: "Authentication and authorization platform.",
    tags: ["Authentication", "Security"],
    budget: "low",
    level: "intermediate",
    pricingUrl: "https://auth0.com/pricing",
    docsUrl: "https://auth0.com/docs"
  },
  {
    id: 18,
    name: "Render",
    provider: "Render",
    description: "Cloud platform for hosting apps and APIs.",
    tags: ["Hosting", "Backend"],
    budget: "low",
    level: "beginner",
    pricingUrl: "https://render.com/pricing",
    docsUrl: "https://render.com/docs"
  }
];

export default services;