const mongoose = require('mongoose');

// Agent Schema - matches agents.json structure
const agentSchema = new mongoose.Schema({
  _id: { 
    type: Number, 
    required: true 
  },
  name: { 
    type: String, 
    required: true 
  },
  active: { 
    type: Boolean, 
    required: true 
  }
}, {
  collection: 'agents',
  _id: false, // Disable auto ObjectId since we use custom numeric _id
  versionKey: false
});

// MongoDB Listing Schema - matches listings.json structure  
const mongoListingSchema = new mongoose.Schema({
  _id: { 
    type: Number, 
    required: true 
  },
  title: { 
    type: String, 
    required: true 
  },
  city: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  },
  agentId: { 
    type: Number, 
    ref: 'Agent',
    required: true 
  }
}, {
  collection: 'listings',
  _id: false, // Disable auto ObjectId since we use custom numeric _id
  versionKey: false
});

// View Schema - matches views.json structure
const viewSchema = new mongoose.Schema({
  listingId: { 
    type: Number, 
    ref: 'MongoListing',
    required: true 
  },
  date: { 
    type: String, 
    required: true 
  },
  views: { 
    type: Number, 
    required: true 
  }
}, {
  collection: 'views',
  versionKey: false
});

// Create and export models
const Agent = mongoose.model('Agent', agentSchema);
const MongoListing = mongoose.model('MongoListing', mongoListingSchema);
const View = mongoose.model('View', viewSchema);

module.exports = {
  Agent,
  MongoListing, 
  View
};
