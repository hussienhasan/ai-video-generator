/** @type {import('drizzle-kit').Config} */
export default {
  schema: './configs/schema.js',
  
  dialect: 'postgresql', // ✅ Correct driver for Neon DB
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_R7T0UDhGSEst@ep-damp-wildflower-ae6auuii-pooler.c-2.us-east-2.aws.neon.tech/ai-video-generator?sslmode=require&channel_binding=require',
  },
};