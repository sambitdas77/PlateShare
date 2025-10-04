// Demo Setup Script - Run this in your browser console at http://localhost:5000

console.log('🚀 Setting up PlateShare demo data...');

// 1. Initialize default badges
async function initBadges() {
  try {
    const response = await fetch('/api/init-badges', { method: 'POST' });
    const result = await response.json();
    console.log('✅ Badges initialized:', result);
    return true;
  } catch (error) {
    console.error('❌ Failed to initialize badges:', error);
    return false;
  }
}

// 2. Create a demo food donation
async function createDemoDonation() {
  try {
    const demoDonation = {
      title: "Fresh Sandwiches & Salads",
      description: "Leftover catering from corporate event. Fresh sandwiches, salads, and fruit. Perfect for lunch!",
      foodType: "prepared_meals",
      quantity: 25,
      pickupAddress: "123 Business District, Downtown",
      latitude: "40.7128",
      longitude: "-74.0060",
      availableUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
      contactPhone: "+1-555-0123"
    };

    const response = await fetch('/api/food-posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(demoDonation)
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✅ Demo donation created:', result);
      return result;
    } else {
      console.error('❌ Failed to create demo donation:', await response.text());
      return null;
    }
  } catch (error) {
    console.error('❌ Error creating demo donation:', error);
    return null;
  }
}

// 3. Run the setup
async function setupDemo() {
  console.log('📋 Initializing badges...');
  const badgesOk = await initBadges();
  
  if (badgesOk) {
    console.log('🍽️ Creating demo food donation...');
    const donation = await createDemoDonation();
    
    if (donation) {
      console.log('🎉 Demo setup complete!');
      console.log('📝 What you can test now:');
      console.log('   • View the demo donation in "Find Food"');
      console.log('   • Create a reservation for the donation');
      console.log('   • Check your points and badges in Profile');
      console.log('   • View the leaderboard');
      console.log('   • Test the map view');
    }
  }
}

// Run the setup
setupDemo();

