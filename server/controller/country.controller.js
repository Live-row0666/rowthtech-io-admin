// const axios = require('axios');
const Country = require('../models/country.model');

// const fetchAndStoreCountries = async (req, res) => {
//   try {
//     const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,idd,cca2,flags');
//     const countries = response.data;

//     // Clear old data if needed
//     await Country.deleteMany({});

//     // Store new data
//     await Country.insertMany(countries);

//     res.status(200).json({ message: 'Countries data saved successfully!', count: countries.length });
//   } catch (error) {
//     console.error(error.message);
//     res.status(500).json({ error: 'Failed to fetch or save countries data' });
//   }
// };


const getAllCountries = async (req, res) => {
    try {
      const countries = await Country.find({}, {
        'name.common': 1,
        'idd.root': 1,
        'idd.suffixes': 1,
        'cca2': 1,
        '_id': 1,
        'flags.png':1,
        'flags.svg':1,
      }); 
      const formattedCountries = countries.map(country => ({
        ...country.toObject(),
        numberCode: country.idd && country.idd.root && country.idd.suffixes && country.idd.suffixes[0] 
          ? `${country.idd.root}${country.idd.suffixes[0]}` 
          : null
      }));
      res.status(200).json({
        status: 200, 
        message: 'Countries fetched successfully', 
        data: formattedCountries
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        status: 500, 
        message: 'Failed to fetch countries data', 
        error: err.message 
      });
    }
};
  

module.exports = {
    // fetchAndStoreCountries ,
    getAllCountries

};
