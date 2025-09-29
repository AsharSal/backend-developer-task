const { DataTypes, Op } = require('sequelize');
const { sequelize } = require('../../config/database');

const Listing = sequelize.define('Listing', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Title is required'
      },
      len: {
        args: [1, 255],
        msg: 'Title must be between 1 and 255 characters'
      }
    }
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'City is required'
      },
      len: {
        args: [1, 100],
        msg: 'City must be between 1 and 100 characters'
      }
    },
    set(value) {
      // Always store city in lowercase
      this.setDataValue('city', value ? value.toLowerCase().trim() : '');
    },
    get() {
      // Always return city capitalized
      const city = this.getDataValue('city');
      return city ? city.charAt(0).toUpperCase() + city.slice(1).toLowerCase() : '';
    }
  },
  price: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    validate: {
      isDecimal: {
        msg: 'Price must be a valid decimal number'
      },
      min: {
        args: [0.01],
        msg: 'Price must be greater than 0'
      }
    },
    get() {
      // Always return price formatted to 2 decimal places
      const price = this.getDataValue('price');
      return price ? parseFloat(price).toFixed(2) : '0.00';
    }
  },
  bedrooms: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      isInt: {
        msg: 'Bedrooms must be a whole number'
      },
      min: {
        args: [0],
        msg: 'Bedrooms cannot be negative'
      },
      max: {
        args: [10],
        msg: 'Bedrooms cannot exceed 10'
      }
    }
  },
  agent_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: {
        msg: 'Agent ID must be a whole number'
      },
      min: {
        args: [1],
        msg: 'Agent ID must be positive'
      }
    }
  }
}, {
  tableName: 'listings',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      fields: ['agent_id']
    },
    {
      fields: ['city']
    },
    {
      fields: ['price']
    }
  ],
  hooks: {
    beforeValidate: (listing) => {
      // Ensure city is stored in lowercase
      if (listing.city) {
        listing.city = listing.city.toLowerCase().trim();
      }
    }
  }
});

module.exports = Listing;
