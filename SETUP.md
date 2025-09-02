# 🚀 Quick Setup Guide for Real API Integration

## 📋 **Step 1: Get API Keys**

### **Required APIs (Free Tiers Available):**

1. **News API** - For real-time trending topics
   - Visit: https://newsapi.org/
   - Sign up for free account
   - Get your API key
   - Free tier: 1,000 requests/day

2. **Calendarific API** - For holidays and events
   - Visit: https://calendarific.com/
   - Sign up for free account  
   - Get your API key
   - Free tier: 1,000 requests/month

## 🔧 **Step 2: Configure Environment Variables**

1. **Create `.env` file** in the root directory:
   ```bash
   # Copy this content to a new file named .env
   REACT_APP_NEWS_API_KEY=your_actual_news_api_key_here
   REACT_APP_CALENDAR_API_KEY=your_actual_calendar_api_key_here
   ```

2. **Replace the placeholder values** with your actual API keys

3. **Save the file** and restart the development server

## 🎯 **Step 3: Test the Integration**

1. **Start the platform**: `npm start`
2. **Check the console** for API connection messages
3. **Use the refresh button** in the header to test API calls
4. **Try searching** for trends using the search functionality

## ⚠️ **Troubleshooting**

### **Common Issues:**

1. **"Failed to fetch trends" error**
   - Check if API keys are correct
   - Verify internet connection
   - Check API rate limits

2. **Platform falls back to mock data**
   - This is normal if APIs fail
   - Check console for specific error messages
   - Verify API keys are set correctly

3. **No data loading**
   - Ensure `.env` file exists in root directory
   - Check that API keys are not empty
   - Restart the development server after adding keys

### **API Status Check:**

- **News API Status**: https://status.newsapi.org/
- **Calendarific Status**: Check their Twitter @calendarific

## 🎉 **What You'll Get:**

✅ **Real-time trending topics** from live news sources  
✅ **Official holidays** from government databases  
✅ **Live search** for discovering new trends  
✅ **Automatic fallback** to mock data if APIs fail  
✅ **Smart refresh** every 8 hours + manual refresh  

## 🔄 **Next Steps:**

1. **Get your API keys** from the services above
2. **Create the `.env` file** with your keys
3. **Restart the server** and enjoy real-time data!
4. **Monitor usage** to stay within free tier limits

---

**Need help? Check the console for error messages or refer to the main README.md**
