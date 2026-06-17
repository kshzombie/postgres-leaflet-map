const express = require('express');
const router = express.Router();
const pool = require('../DB'); // Loads your working database connection

router.get('/', async (req, res) => {
  try {
    // This SQL query tells PostGIS to build a standardized GeoJSON map file 
    // directly inside the database using your specific column names.
    const query = `
      SELECT jsonb_build_object(
        'type', 'FeatureCollection',
        'features', jsonb_agg(
          jsonb_build_object(
            'type', 'Feature',
            'geometry', ST_AsGeoJSON(geom)::jsonb,
            'properties', jsonb_build_object(
              'county', county,
              'pop', COALESCE(county_pop, 0),
              'land_area', COALESCE(area, 0)
            )
          )
        )
      ) AS geojson FROM county;
    `;
    
    const result = await pool.query(query);
    
    // Send the structured map data to the frontend browser
    res.json(result.rows[0].geojson); 
  } catch (error) {
    console.error("❌ SQL Query Error:", error.message);
    res.status(500).json({ error: 'Database query failed' });
  }
});

module.exports = router;