import { Request, Response } from 'express';

export const chatWithAI = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ message: 'A message string is required' });
    }

    const msg = message.toLowerCase().trim();
    let reply = '';
    let suggestedLinks: { label: string; path: string }[] = [];

    if (msg.includes('list') || msg.includes('create') || msg.includes('add property') || msg.includes('publish')) {
      reply = "To list a new property on EstateHub, log in to your Agent or Owner account, navigate to the Dashboard, and click on 'Create New Listing'. You'll need to fill out property parameters (beds, baths, square footage), upload images, add amenities, and specify the location coordinates.";
      suggestedLinks = [
        { label: 'Create Listing Form', path: '/dashboard/agent/create' },
        { label: 'My Listings', path: '/dashboard/agent/listings' }
      ];
    } else if (msg.includes('booking') || msg.includes('visit') || msg.includes('schedule') || msg.includes('showing')) {
      reply = "Scheduling a visit is easy! Find any property you're interested in on our search page, click 'View Details', and use the 'Schedule a Visit' widget on the right. You can select your preferred date and time slot. The listing agent or owner will then confirm or reschedule the visit.";
      suggestedLinks = [
        { label: 'Browse Properties', path: '/search' },
        { label: 'My Bookings', path: '/dashboard/bookings' }
      ];
    } else if (msg.includes('filter') || msg.includes('search') || msg.includes('map') || msg.includes('radius')) {
      reply = "Our search interface supports multiple filters! You can filter properties by purpose (Sale or Rent), price ranges, property type, city, rooms, and facilities. You can also toggle the 'Map View' to discover listings geographically or draw search radii.";
      suggestedLinks = [
        { label: 'Search Interface', path: '/search' },
        { label: 'Interactive Map', path: '/map' }
      ];
    } else if (msg.includes('mortgage') || msg.includes('calculator') || msg.includes('payment') || msg.includes('interest')) {
      reply = "To estimate your monthly financing costs, use our interactive Mortgage Calculator. You can adjust the home price, down payment, interest rates, and duration. It also lets you factor in annual property taxes, home insurance, and monthly HOA/maintenance fees.";
      suggestedLinks = [
        { label: 'Mortgage Calculator', path: '/mortgage-calculator' }
      ];
    } else if (msg.includes('compare') || msg.includes('comparison')) {
      reply = "EstateHub offers a side-by-side Property Comparison tool. You can select up to 3 listings from the search page and compare them on key specifications: price, area size, rooms, status, and amenities, highlighting the best value in each category.";
      suggestedLinks = [
        { label: 'Property Comparison', path: '/compare' }
      ];
    } else if (msg.includes('help') || msg.includes('support') || msg.includes('ticket')) {
      reply = "Need support? You can search our Help Center for documentation, or contact us directly by opening a support ticket in your dashboard. Our support staff will respond to you within 24 hours.";
      suggestedLinks = [
        { label: 'Help & FAQs', path: '/help' },
        { label: 'Dashboard', path: '/dashboard' }
      ];
    } else {
      reply = "Hello! I am your EstateHub AI Assistant. I can help guide you on how to list a property, schedule property visits, apply advanced search filters, use the mortgage calculator, or perform property comparisons. What would you like to explore?";
      suggestedLinks = [
        { label: 'Browse Listings', path: '/search' },
        { label: 'Open Dashboard', path: '/dashboard' }
      ];
    }

    return res.json({
      reply,
      suggestedLinks,
    });
  } catch (error) {
    console.error('AI chat error:', error);
    return res.status(500).json({ message: 'Internal server error processing AI assistant request' });
  }
};
