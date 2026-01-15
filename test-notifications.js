// Test script for creating notifications
// Run this with: node test-notifications.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Sample notifications to create
const sampleNotifications = [
  {
    title: "Speeding Violation",
    fine: 500,
    description: "Exceeding speed limit by 20 km/h on Western Express Highway",
    createdBy: "Traffic Control System"
  },
  {
    title: "No Parking Zone",
    fine: 200,
    description: "Vehicle parked in no parking zone near Bandra Station",
    createdBy: "Traffic Control System"
  },
  {
    title: "Red Light Violation",
    fine: 1000,
    description: "Vehicle crossed red light at Andheri East intersection",
    createdBy: "Traffic Control System"
  },
  {
    title: "Helmet Violation",
    fine: 300,
    description: "Rider without helmet on Pune-Satara Road",
    createdBy: "Traffic Control System"
  },
  {
    title: "Wrong Lane Driving",
    fine: 400,
    description: "Vehicle driving in wrong direction on MG Road",
    createdBy: "Traffic Control System"
  }
];

async function createNotifications() {
  try {
    console.log('Creating sample notifications...\n');
    
    for (const notification of sampleNotifications) {
      const response = await axios.post(`${API_BASE_URL}/notifications`, notification);
      console.log(`✅ Created: ${notification.title} - Fine: ₹${notification.fine}`);
    }
    
    console.log('\n🎉 All notifications created successfully!');
    
    // Fetch and display all notifications
    const fetchResponse = await axios.get(`${API_BASE_URL}/notifications`);
    console.log(`\n📊 Total notifications: ${fetchResponse.data.data.length}`);
    console.log(`🔔 Unseen notifications: ${fetchResponse.data.unseenCount}`);
    
  } catch (error) {
    console.error('❌ Error creating notifications:', error.response?.data || error.message);
  }
}

// Fetch unseen count
async function checkUnseenCount() {
  try {
    const response = await axios.get(`${API_BASE_URL}/notifications/unseen/count`);
    console.log(`🔔 Current unseen count: ${response.data.unseenCount}`);
  } catch (error) {
    console.error('❌ Error fetching unseen count:', error.response?.data || error.message);
  }
}

// Main execution
if (process.argv[2] === 'check') {
  checkUnseenCount();
} else {
  createNotifications();
}
