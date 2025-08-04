# Use official Node.js image as base
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json before copying rest of the code
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

# Expose the frontend dev port (change this if you're using a different one)
EXPOSE 3000

# Start the React dev server (if it's a dev image)
CMD ["npm", "run", "dev"]
